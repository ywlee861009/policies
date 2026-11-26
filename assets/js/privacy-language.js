(function () {
  "use strict";

  var script = document.querySelector("script[data-policy-root]");
  if (!script) return;

  var root = script.getAttribute("data-policy-root");
  if (!root) return;
  var supported = (script.getAttribute("data-policy-languages") || "ko,en").toLowerCase().split(",");

  function match(value) {
    var tag = (value || "").trim().toLowerCase().replace(/_/g, "-");
    if (tag === "zh" || tag === "zh-cn" || tag === "zh-sg") tag = "zh-hans";
    if (tag === "in" || tag.indexOf("in-") === 0) tag = "id" + tag.slice(2);
    while (tag) {
      if (supported.indexOf(tag) !== -1) return tag;
      var separator = tag.lastIndexOf("-");
      tag = separator === -1 ? "" : tag.slice(0, separator);
    }
    return null;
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
