// Classic (non-module) script: runs before any module so load failures are visible.
(function () {
  'use strict';
  const MAX = 100;
  const entries = [];
  let errors = 0, list, toggle, panel;

  function format(value) {
    if (value instanceof Error) return value.stack || value.message;
    if (typeof value === 'object' && value !== null) {
      try { return JSON.stringify(value); } catch (e) { return String(value); }
    }
    return String(value);
  }

  function line(entry) {
    const div = document.createElement('div');
    div.className = 'err-' + entry.type;
    div.textContent = entry.text;
    return div;
  }

  function log(type, args) {
    const entry = { type, text: '[' + type + '] ' + args.map(format).join(' ') };
    entries.push(entry);
    if (entries.length > MAX) entries.shift();
    if (type === 'error') errors++;
    if (!list) return;
    list.append(line(entry));
    if (list.children.length > MAX) list.firstChild.remove();
    update();
  }

  function update() {
    toggle.textContent = errors ? 'Errors: ' + errors : 'Console';
    toggle.classList.toggle('has-errors', errors > 0);
  }

  ['log', 'warn', 'error'].forEach(function (type) {
    const original = console[type].bind(console);
    console[type] = function () {
      original.apply(null, arguments);
      log(type, Array.from(arguments));
    };
  });

  // Capture phase also catches failed <script>, <link> and <img> loads.
  window.addEventListener('error', function (e) {
    if (e.target && e.target !== window) {
      log('error', ['Failed to load: ' + (e.target.src || e.target.href || e.target.tagName)]);
    } else {
      log('error', [e.message + ' (' + e.filename + ':' + e.lineno + ')']);
    }
  }, true);

  window.addEventListener('unhandledrejection', function (e) {
    log('error', ['Unhandled promise:', e.reason]);
  });

  document.addEventListener('DOMContentLoaded', function () {
    toggle = document.createElement('button');
    toggle.id = 'err-toggle';
    panel = document.createElement('div');
    panel.id = 'err-panel';
    panel.hidden = true;
    const copy = document.createElement('button');
    copy.textContent = 'Copy log';
    copy.onclick = function () {
      const text = navigator.userAgent + '\n' + entries.map(function (e) { return e.text; }).join('\n');
      navigator.clipboard.writeText(text).then(
        function () { copy.textContent = 'Copied'; },
        function () { copy.textContent = 'Copy failed: long-press the text'; }
      );
    };
    list = document.createElement('div');
    list.id = 'err-list';
    entries.forEach(function (e) { list.append(line(e)); });
    panel.append(copy, list);
    toggle.onclick = function () { panel.hidden = !panel.hidden; };
    document.body.append(panel, toggle);
    update();
  });
})();
