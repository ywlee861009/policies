import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../assets/js/privacy-language.js", import.meta.url), "utf8");
const passingByLanguages = "ko,en,hi,bn,es,de,ja,id,vi,th".split(",");
const sevenLanguages = "ko,en,hi,fr,es,ja,zh-Hans".split(",");

function supportedLanguages(slug) {
  if (slug === "passingby") return passingByLanguages;
  if (slug === "reverence" || slug === "brayne" || slug === "adeline") return sevenLanguages;
  return ["ko", "en"];
}

function redirect({ slug, section = "privacy", language, languages = [], query = "", hash = "", root, script = true }) {
  let destination;
  const base = `/policies/${slug}/${section}/`;
  vm.runInNewContext(source, {
    URL,
    navigator: { language, languages },
    document: {
      querySelector: () => script ? {
        getAttribute: (name) => name === "data-policy-root"
          ? root ?? base
          : supportedLanguages(slug).join(","),
      } : null,
    },
    window: {
      location: {
        href: `https://ywlee861009.github.io${base}${query}${hash}`,
        replace: (url) => { destination = url; },
      },
    },
  });
  return destination;
}

for (const [slug, section] of [
  ["reverence", "privacy"],
  ["reverence", "terms"],
  ["adeline", "privacy"],
  ["adeline", "terms"],
  ["brayne", "privacy"],
  ["passingby", "privacy"],
  ["brayne", "terms"],
  ["passingby", "terms"],
  ["cubie", "privacy"],
  ["cubie", "terms"],
  ["idiom", "privacy"],
  ["idiom", "terms"],
]) {
  const base = `https://ywlee861009.github.io/policies/${slug}/${section}/`;
  const supported = supportedLanguages(slug);
  test(`${slug}/${section}: supported browser languages open a translation with English as fallback`, () => {
    for (const [language, expected] of [["ko", "ko"], ["ko-KR", "ko"], ["KO-kr", "ko"], ["en-US", "en"],
      ["ja-JP", supported.includes("ja") ? "ja" : "en"], ["de", supported.includes("de") ? "de" : "en"],
      ["fr-FR", supported.includes("fr") ? "fr" : "en"], ["", "en"], [undefined, "en"]]) {
      assert.equal(redirect({ slug, section, language }), `${base}${expected}/`);
    }
    assert.match(redirect({ slug, section, language: "en-US", languages: ["en-US", "ko-KR"] }), /\/en\/$/);
    assert.match(redirect({ slug, section, language: undefined, languages: ["ko-KR"] }), /\/ko\/$/);
  });

  test(`${slug}/${section}: explicit app language wins and query/fragment survive`, () => {
    for (const [language, requested] of [["ko-KR", "en"], ["en-US", "ko"]]) {
      const query = `?lang=${requested}&source=app`;
      const hash = "#contact";
      assert.equal(redirect({ slug, section, language, query, hash }), `${base}${requested}/${query}${hash}`);
    }
    const fallback = supported.includes("ja") ? "ja" : "en";
    assert.equal(redirect({ slug, section, language: "ja-JP", query: "?lang=fr" }),
      `${base}${supported.includes("fr") ? "fr" : fallback}/?lang=fr`);
  });

  test(`${slug}/${section}: automatic routing is confined to the gateway`, () => {
    const gateway = readFileSync(new URL(`../${slug}/${section}/index.md`, import.meta.url), "utf8");
    assert.ok(gateway.includes(`layout: ${section}-gateway`));
    assert.match(gateway, /auto_language: true/);
    assert.ok(gateway.includes(`policy_root: /${slug}/${section}/`));
    assert.ok(gateway.includes(`english_source: ${slug}/${section}/en/index.md`));
    for (const lang of supported) {
      const page = readFileSync(new URL(`../${slug}/${section}/${lang.toLowerCase()}/index.md`, import.meta.url), "utf8");
      assert.ok(page.includes(`lang: ${lang}`));
      assert.ok(page.includes(`policy_root: /${slug}/${section}/`));
      assert.match(page, /layout: privacy\n/);
      assert.doesNotMatch(page, /auto_language: true/);
      assert.match(page, /\n# /);
    }
  });
}

for (const section of ["privacy", "terms"]) {
  test(`passingby/${section}: all app languages take priority over browser preferences`, () => {
    const base = `https://ywlee861009.github.io/policies/passingby/${section}/`;
    for (const lang of passingByLanguages) {
      const query = `?lang=${lang}&source=app`;
      const hash = "#contact";
      assert.equal(redirect({ slug: "passingby", section, language: "fr-FR", query, hash }),
        `${base}${lang}/${query}${hash}`);
    }
    assert.equal(redirect({ slug: "passingby", section, language: "en-US", query: "?lang=in-ID" }),
      `${base}id/?lang=in-ID`);
  });
}

test("missing routing metadata leaves the readable fallback untouched", () => {
  assert.equal(redirect({ slug: "adeline", language: "ko", script: false }), undefined);
  assert.equal(redirect({ slug: "adeline", language: "ko", root: "" }), undefined);
});

for (const app of ["adeline", "brayne", "reverence"]) {
  for (const section of ["privacy", "terms"]) {
    test(`${app}/${section}: all app languages are available with English as fallback`, () => {
      const base = `https://ywlee861009.github.io/policies/${app}/${section}/`;
      for (const lang of sevenLanguages) {
        const slug = lang.toLowerCase();
        assert.equal(redirect({ slug: app, section, language: lang }), `${base}${slug}/`);
        const query = `?lang=${lang}&source=app`;
        assert.equal(redirect({ slug: app, section, language: "ko-KR", query, hash: "#contact" }),
          `${base}${slug}/${query}#contact`);
      }
      for (const language of ["zh", "zh-Hans-CN", "zh_CN", "zh-SG"]) {
        assert.equal(redirect({ slug: app, section, language }), `${base}zh-hans/`);
      }
      for (const language of ["zh-Hant", "zh-TW", "pt-BR"]) {
        assert.equal(redirect({ slug: app, section, language }), `${base}en/`);
      }
    });
  }
}

test("Tongtong translations link to the matching document and describe Firebase services", () => {
  for (const tag of sevenLanguages) {
    const lang = tag.toLowerCase();
    for (const section of ["privacy", "terms"]) {
      const page = readFileSync(new URL(`../reverence/${section}/${lang}/index.md`, import.meta.url), "utf8");
      const other = section === "privacy" ? "terms" : "privacy";
      assert.ok(page.includes(`https://ywlee861009.github.io/policies/reverence/${other}/${lang}/`));
      assert.ok(page.includes("com.kero.reverence") && page.includes("mailto:ywlee861009@gmail.com"));
      if (section === "privacy") {
        assert.ok(page.includes("Google Analytics") && page.includes("Firebase Crashlytics"));
        assert.ok(page.includes("Firebase Remote Config"));
      }
    }
  }
});
