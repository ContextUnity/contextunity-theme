import test from "node:test";
import assert from "node:assert/strict";
import switcher from "../src/switcher/switcher.js";

function makeFakeEnv({ storage = {}, prefersDark = false } = {}) {
  const map = new Map(Object.entries(storage));
  const classes = new Set();
  const events = [];
  const doc = {
    documentElement: {
      dataset: {},
      classList: {
        toggle(name, on) {
          if (on) classes.add(name);
          else classes.delete(name);
        },
        contains(name) {
          return classes.has(name);
        },
      },
    },
  };
  const win = {
    document: doc,
    localStorage: {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, v),
      removeItem: (k) => map.delete(k),
    },
    matchMedia: () => ({ matches: prefersDark, addEventListener() {} }),
    CustomEvent: class {
      constructor(type, init) {
        this.type = type;
        this.detail = init?.detail;
      }
    },
    dispatchEvent: (e) => events.push(e),
    addEventListener() {},
  };
  return { win, map, doc, events };
}

test("follows prefers-color-scheme when unset", () => {
  const env = makeFakeEnv({ prefersDark: true });
  const ctrl = switcher.createThemeController(env.win);
  assert.equal(ctrl.get(), "dark");
  assert.equal(ctrl.getPreference(), "system");
  assert.equal(env.doc.documentElement.dataset.colorScheme, "dark");
  assert.equal(env.doc.documentElement.classList.contains("dark"), true);
});

test("migrates legacy cm-theme once to cu-theme", () => {
  const env = makeFakeEnv({ storage: { "cm-theme": "light" }, prefersDark: true });
  const ctrl = switcher.createThemeController(env.win);
  assert.equal(ctrl.get(), "light");
  assert.equal(env.map.get("cu-theme"), "light");
  assert.equal(env.map.has("cm-theme"), false);
});

test("toggle persists and emits cu:theme-change", () => {
  const env = makeFakeEnv({ storage: { "cu-theme": "light" } });
  const ctrl = switcher.createThemeController(env.win);
  ctrl.toggle();
  assert.equal(ctrl.get(), "dark");
  assert.equal(env.map.get("cu-theme"), "dark");
  assert.equal(env.doc.documentElement.classList.contains("dark"), true);
  assert.equal(env.events.at(-1).type, "cu:theme-change");
});
