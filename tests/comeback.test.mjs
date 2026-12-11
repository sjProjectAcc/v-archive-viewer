import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

test("comeback uses a fixed scoped baseline and requires manual completion for 100", async () => {
  const source = await readFile(new URL("../web/app.js", import.meta.url), "utf8");
  const code = source.slice(source.indexOf("function comebackStorageKey("), source.indexOf("function latestHistoryEventAt("));
  const records = [
    { title: 1, button: 4, pattern: "SC", name: "One", floorName: "1.1", level: 2, score: 98 },
    { title: 2, button: 4, pattern: "SC", name: "Two", floorName: "1.2", level: 3, score: 100 },
  ];
  const state = { payload: { nickname: "Tester", records }, comebackRenderToken: 0 };
  const store = new Map();
  const elements = new Map();
  const getElementById = (id) => {
    if (!elements.has(id)) elements.set(id, { value: "", replaceChildren() { this.innerHTML = ""; } });
    return elements.get(id);
  };
  for (const [id, value] of Object.entries({ comebackMode: "level", comebackMin: "1", comebackMax: "15" })) {
    getElementById(id).value = value;
  }
  const ctx = vm.createContext({
    state, document: { getElementById }, viewSelect: { value: "comeback" },
    cacheKey: (name) => name.toLowerCase(),
    loadSharedData: async (key) => store.get(key),
    saveSharedData: async (key, value) => store.set(key, value),
    confirm: () => true,
    recordKey: (row) => `${row.button}|${row.title}|${row.pattern}`,
    getFloorLabel: (row) => row.floorName,
    floorIndex: (value) => ["1.1", "1.2"].indexOf(value),
    formatDate: String, escapeHtml: String, formatValue: String,
  });
  vm.runInContext(code, ctx);
  await ctx.saveComebackBaseline();
  assert.match(getElementById("comebackStatus").textContent, /0\/2/);
  records[0].score = 99;
  await ctx.renderComeback();
  assert.match(getElementById("comebackStatus").textContent, /1\/2/);
  getElementById("comebackMax").value = "2";
  await ctx.renderComeback();
  assert.match(getElementById("comebackStatus").textContent, /1\/2.*1\/1/);
  await ctx.toggleComebackPerfect("4|2|SC");
  assert.match(getElementById("comebackStatus").textContent, /2\/2.*복귀 완료/);
  await ctx.toggleComebackPerfect("4|2|SC");
  assert.match(getElementById("comebackStatus").textContent, /1\/2/);
  state.payload = { nickname: "Other", records };
  await ctx.renderComeback();
  assert.match(getElementById("comebackStatus").textContent, /기준으로 저장하세요/);
});
