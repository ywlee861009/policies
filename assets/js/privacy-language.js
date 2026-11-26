(function () {
  "use strict";

  var script = document.querySelector("script[data-policy-root]");
  if (!script) return;

  var root = script.getAttribute("data-policy-root");
  if (!root) return;
  var supported = (script.getAttribute("data-policy-languages") || "ko,en").split(",");

  function match(value) {
    var tag = (value || "").toLowerCase().split(/[-_]/)[0];
    if (tag === "in") tag = "id";
    return supported.indexOf(tag) === -1 ? null : tag;
  }

  // Explicit app language takes priority over the browser's primary language.
  var current = new URL(window.location.href);
  var preferred = navigator.language || (navigator.languages || [])[0] || "en";
  var language = match(current.searchParams.get("lang")) || match(preferred) || "en";

  var target = new URL(root + language + "/", current);
  target.search = current.search;
  target.hash = current.hash;

  // Replacing the gateway keeps the Back button from entering a redirect loop.
  window.location.replace(target.href);
}());
