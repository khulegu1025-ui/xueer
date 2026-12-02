/* Optional sync to a JSON file in your own GitHub repository (Contents API).
   The token stays in this browser only; it is never written into exports or the synced file. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store;
  var TOKEN_KEY = 'xueer.ghToken', CFG_KEY = 'xueer.ghConfig';
  var G = { busy: false, lastError: null };

  G.config = function () {
    var d = { owner: '', repo: '', branch: 'main', path: 'progress/xueer-progress.json' };
    try { return Object.assign(d, JSON.parse(localStorage.getItem(CFG_KEY) || '{}')); } catch (e) { return d; }
  };
  G.setConfig = function (cfg) { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); };
  G.token = function () { return localStorage.getItem(TOKEN_KEY) || ''; };
  G.setToken = function (t) { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); };
  G.ready = function () { var c = G.config(); return !!(c.owner && c.repo && c.path && G.token()); };
  G.dirty = function () { var b = S.state.backup; return !b.lastSync || (S.state.updatedAt > b.lastSync); };

  function b64encode(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function b64decode(b64) {
    var bin = atob(String(b64).replace(/\s/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function api(method, path, body, accept) {
    var headers = {
      'Authorization': 'Bearer ' + G.token(),
      'Accept': accept || 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (body) headers['Content-Type'] = 'application/json';
    return fetch('https://api.github.com' + path, { method: method, headers: headers, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
  }

  function repoPath(c) { return '/repos/' + encodeURIComponent(c.owner) + '/' + encodeURIComponent(c.repo); }
  function filePath(c) { return repoPath(c) + '/contents/' + c.path.split('/').filter(Boolean).map(encodeURIComponent).join('/'); }

  function explain(status, action) {
    if (status === 401) return 'GitHub rejected the token. It may be wrong or expired.';
    if (status === 403) return 'The token is not allowed to ' + action + '. Give it "Contents: Read and write" on this repository.';
    if (status === 404) return 'Repository or branch not found, or the token cannot see it. Check owner, repository and branch.';
    if (status === 409 || status === 422) return 'The file changed on GitHub while syncing. Sync again.';
    return 'GitHub answered with status ' + status + ' while trying to ' + action + '.';
  }

  G.test = function () {
    var c = G.config();
    return api('GET', repoPath(c)).then(function (r) {
      if (!r.ok) throw new Error(explain(r.status, 'read the repository'));
      return r.json();
    }).then(function (j) {
      return { name: j.full_name, private: j.private, push: j.permissions ? j.permissions.push : null };
    });
  };

  G.fetchRemote = function () {
    var c = G.config();
    var q = '?ref=' + encodeURIComponent(c.branch);
    return api('GET', filePath(c) + q).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(explain(r.status, 'read your progress file'));
      return r.json().then(function (j) {
        if (j.content && j.encoding === 'base64') return { sha: j.sha, text: b64decode(j.content) };
        // Large files: fetch the raw body.
        return api('GET', filePath(c) + q, null, 'application/vnd.github.raw+json').then(function (raw) {
          if (!raw.ok) throw new Error(explain(raw.status, 'read your progress file'));
          return raw.text().then(function (t) { return { sha: j.sha, text: t }; });
        });
      });
    }).then(function (res) {
      if (!res) return null;
      var data;
      try { data = JSON.parse(res.text); } catch (e) { throw new Error('The file on GitHub is not valid JSON. Fix or delete it, then sync again.'); }
      return { sha: res.sha, data: data };
    });
  };

  G.message = function () {
    var rec = S.state.days[U.today()];
    var min = XE.L.minutes(rec);
    return 'Study log ' + U.today() + ': ' + min + ' min, streak ' + XE.L.streak();
  };

  /* Pull, merge, push. Resolves with a short status string. */
  G.sync = function (attempt) {
    if (G.busy) return Promise.resolve('busy');
    if (!G.ready()) return Promise.reject(new Error('Fill in owner, repository and token first.'));
    G.busy = true; G.lastError = null;
    document.dispatchEvent(new CustomEvent('xe:sync'));
    var c = G.config();
    return G.fetchRemote().then(function (remote) {
      if (remote && S.isValid(remote.data)) S.state = S.merge(S.state, remote.data);
      var body = { message: G.message(), content: b64encode(S.exportJSON()), branch: c.branch };
      if (remote) body.sha = remote.sha;
      return api('PUT', filePath(c), body);
    }).then(function (r) {
      if ((r.status === 409 || r.status === 422) && !attempt) { G.busy = false; return G.sync(1); }
      if (!r.ok) throw new Error(explain(r.status, 'write your progress file'));
      S.state.backup.lastSync = new Date().toISOString();
      S.save({ keepTime: true });
      return 'synced';
    }).catch(function (e) {
      G.lastError = e.message || String(e);
      throw e;
    }).finally(function () {
      G.busy = false;
      document.dispatchEvent(new CustomEvent('xe:sync'));
    });
  };

  /* Replace local data with the GitHub copy (used on a new device). */
  G.pullReplace = function () {
    return G.fetchRemote().then(function (remote) {
      if (!remote) throw new Error('No progress file found at that path yet.');
      if (!S.isValid(remote.data)) throw new Error('That file is not a 学而 progress file.');
      S.replace(remote.data);
      S.state.backup.lastSync = new Date().toISOString();
      S.save({ keepTime: true });
    });
  };

  /* Auto-sync: a few minutes after changes, and when the tab is hidden. */
  var auto = U.debounce(function () {
    if (S.state.profile.autoSync && G.ready() && G.dirty()) G.sync().catch(function () {});
  }, 3 * 60 * 1000);
  G.startAuto = function () {
    S.on(function () { if (S.state.profile.autoSync) auto(); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden' && S.state.profile.autoSync && G.ready() && G.dirty()) G.sync().catch(function () {});
    });
  };

  XE.sync = G;
})(window.XE);
