/*
 * UNLUCKY RUST — story model
 * Merges data/story.zh.js and data/story.en.js into one bilingual story object.
 * Every text field becomes { zh, en } so `t()` can pick the active language.
 */
(function (UR) {
  "use strict";

  const zh = window.UNLUCKY_DATA_ZH;
  const en = window.UNLUCKY_DATA_EN;

  if (!zh || !en) {
    UR.story = null;
    return;
  }

  const L = (a, b) => ({
    zh: a == null ? "" : String(a),
    en: b == null ? (a == null ? "" : String(a)) : String(b)
  });

  function mergeEffects(z, e) {
    if (!z) return undefined;
    const out = Object.assign({}, z);
    if (z.log !== undefined) out.log = L(z.log, e && e.log);
    return out;
  }

  function mergeChoices(zc, ec) {
    return (zc || []).map((c, i) => {
      const e = (ec || [])[i] || {};
      const out = { text: L(c.text, e.text), next: c.next };
      if (c.correct !== undefined) out.correct = c.correct;
      if (c.effects) out.effects = mergeEffects(c.effects, e.effects);
      if (c.log !== undefined) out.log = L(c.log, e.log);
      if (c.why !== undefined) out.why = L(c.why, e.why);
      return out;
    });
  }

  function mergeNode(zn, enNode) {
    const e = enNode || {};
    const out = {};
    if (zn.speaker !== undefined) out.speaker = zn.speaker;
    if (zn.text !== undefined) out.text = L(zn.text, e.text);
    if (zn.next !== undefined) out.next = zn.next;
    if (zn.type !== undefined) out.type = zn.type;
    if (zn.effects) out.effects = mergeEffects(zn.effects, e.effects);
    if (zn.choices) out.choices = mergeChoices(zn.choices, e.choices);
    return out;
  }

  function mergeScreens(zs, es) {
    if (!zs) return undefined;
    const out = {};
    Object.keys(zs).forEach((id) => {
      const z = zs[id];
      const e = (es || {})[id] || {};
      const item = {
        app: z.app,
        badge: z.badge || "",
        title: L(z.title, e.title),
        url: L(z.url || "", e.url || z.url || ""),
        lines: (z.lines || []).map((line, i) => {
          const el = (e.lines || [])[i] || [];
          return [line[0], L(line[1], el[1] !== undefined ? el[1] : line[1])];
        })
      };
      out[id] = item;
    });
    return out;
  }

  function mergeChapter(zc, ec) {
    const e = ec || {};
    const nodes = {};
    Object.keys(zc.nodes || {}).forEach((id) => {
      nodes[id] = mergeNode(zc.nodes[id], (e.nodes || {})[id]);
    });
    const chapter = {
      id: zc.id,
      number: zc.number,
      title: L(zc.title, e.title),
      tagline: L(zc.tagline, e.tagline),
      goal: L(zc.goal, e.goal),
      status: zc.status,
      minutes: zc.minutes,
      start: zc.start,
      complete: {
        title: L(zc.complete && zc.complete.title, e.complete && e.complete.title),
        text: L(zc.complete && zc.complete.text, e.complete && e.complete.text)
      },
      nodes
    };
    const screens = mergeScreens(zc.screens, e.screens);
    if (screens) chapter.screens = screens;
    return chapter;
  }

  const ui = {};
  Object.keys(zh.ui || {}).forEach((key) => {
    ui[key] = L(zh.ui[key], en.ui && en.ui[key] !== undefined ? en.ui[key] : zh.ui[key]);
  });

  const cast = {};
  Object.keys(zh.cast || {}).forEach((key) => {
    const e = (en.cast || {})[key] || {};
    cast[key] = { zh: zh.cast[key].label, en: e.label, tone: zh.cast[key].tone || "narrator" };
  });

  UR.story = {
    meta: {
      title: L(zh.meta.title, en.meta && en.meta.title),
      subtitle: L(zh.meta.subtitle, en.meta && en.meta.subtitle),
      version: zh.meta.version
    },
    ui,
    cast,
    chapters: (zh.chapters || []).map((zc, i) => mergeChapter(zc, (en.chapters || [])[i])),
    endings: {
      good: {
        title: L(zh.endings.good.title, en.endings && en.endings.good && en.endings.good.title),
        body: L(zh.endings.good.body, en.endings && en.endings.good && en.endings.good.body)
      },
      bad: {
        title: L(zh.endings.bad.title, en.endings && en.endings.bad && en.endings.bad.title),
        body: L(zh.endings.bad.body, en.endings && en.endings.bad && en.endings.bad.body)
      }
    }
  };

  // Kept for scripts and tests that expect the old global name.
  window.UNLUCKY_STORY = UR.story;
})((window.UR = window.UR || {}));
