import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Levels, States, Overall } from "../Zero/Levels.js";
import { Svg, Page } from "../Zero/Graph.js";

const Docs = fileURLToPath(new URL("../../Docs/", import.meta.url));

test("every level has a whole percent and a known state", () => {
  for (const Level of Levels) {
    assert.ok(Number.isInteger(Level.Percent) && Level.Percent >= 0 && Level.Percent <= 100, Level.Name);
    assert.ok(States.includes(Level.State), Level.Name);
  }
});

test("done means 100 and queued means 0", () => {
  for (const Level of Levels) {
    if (Level.State === "done") assert.equal(Level.Percent, 100, Level.Name);
    if (Level.State === "queued") assert.equal(Level.Percent, 0, Level.Name);
  }
});

test("overall is the rounded mean", () => {
  assert.equal(Overall([{ Percent: 100 }, { Percent: 0 }, { Percent: 0 }]), 33);
});

test("svg has one pill per level plus overall", () => {
  const Out = Svg();
  assert.equal(Out.match(/<clipPath/g).length, Levels.length + 1);
  for (const Level of Levels) assert.ok(Out.includes(`>${Level.Name}</text>`), Level.Name);
});

test("svg escapes markup in names", () => {
  assert.ok(Svg([{ Name: "<b>", Percent: 50, State: "active", Note: "" }]).includes("&lt;b&gt;"));
});

test("page lists every level and cannot be broken out of its script", () => {
  const Out = Page([{ Name: "</script>", Percent: 10, State: "active", Note: "" }]);
  assert.ok(!Out.includes("</script>\",") );
  assert.ok(Out.includes("overall"));
});

test("committed graphs match the data", () => {
  assert.equal(readFileSync(`${Docs}Progress.svg`, "utf8"), Svg());
  assert.equal(readFileSync(`${Docs}Progress.html`, "utf8"), Page());
});
