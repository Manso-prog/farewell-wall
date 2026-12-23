// Tests for the input rules shared by the forms and the API (lib/validate.js)
// and the date/time helpers (lib/sample-data.js).
// Run with:  npm test   (uses Node's built-in test runner, nothing to install)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  checkSignout,
  checkNote,
  tidyName,
  cleanRegId,
  formatIdDigits,
  REG_ID_PATTERN,
  NOTE_MAX,
  cleanHand,
  sameName,
} from "../lib/validate.js";
import { formatDate, formatTime, initials, shortName } from "../lib/sample-data.js";

test("tidyName: trims, joins spaces and capitalises each word", () => {
  assert.equal(tidyName("  aminata   KAMARA "), "Aminata Kamara");
  assert.equal(tidyName("abu-bakarr o'neil"), "Abu-Bakarr O'Neil");
});

test("cleanRegId: removes spaces and uppercases", () => {
  assert.equal(cleanRegId(" f-22-53416 "), "F-22-53416");
});

test("formatIdDigits: numbers only, dash added after the year", () => {
  assert.equal(formatIdDigits("2253416"), "22-53416");
  assert.equal(formatIdDigits("22a-53 416"), "22-53416");
  assert.equal(formatIdDigits("2"), "2");
  assert.equal(formatIdDigits("123456789"), "12-345678"); // capped at 8 digits
});

test("Registration ID format F-22-53416", () => {
  for (const ok of ["F-22-53416", "F-19-1234", "F-24-123456"])
    assert.ok(REG_ID_PATTERN.test(ok), ok);
  for (const bad of [
    "2253416",
    "F2253416",
    "F-2-53416",
    "G-22-53416",
    "F-22-123",
    "F-22-1234567",
  ]) {
    assert.ok(!REG_ID_PATTERN.test(bad), bad);
  }
});

test("checkSignout accepts a valid entry and tidies it", () => {
  const { value, errors } = checkSignout({
    name: " manso  brima marah",
    regId: "f-22-53416",
  });
  assert.deepEqual(errors, {});
  assert.deepEqual(value, { name: "Manso Brima Marah", regId: "F-22-53416" });
});

test("checkSignout rejects missing, single and non-letter names", () => {
  assert.ok(checkSignout({ name: "", regId: "F-22-53416" }).errors.name);
  assert.ok(checkSignout({ name: "Manso", regId: "F-22-53416" }).errors.name);
  assert.ok(checkSignout({ name: "Manso <script>", regId: "F-22-53416" }).errors.name);
  assert.ok(
    checkSignout({ name: "a".repeat(40) + " " + "b".repeat(30), regId: "F-22-53416" })
      .errors.name,
  );
});

test("checkSignout rejects a wrong or missing Registration ID", () => {
  assert.ok(checkSignout({ name: "Manso Marah", regId: "" }).errors.regId);
  assert.ok(checkSignout({ name: "Manso Marah", regId: "2201234" }).errors.regId);
});

test("checkSignout survives odd input (database tricks, missing body)", () => {
  assert.ok(checkSignout({ name: { $gt: "" }, regId: "F-22-53416" }).errors.name);
  assert.ok(checkSignout(undefined).errors.name);
});

test("checkNote: empty, too long, and valid messages", () => {
  assert.ok(checkNote({ text: "   " }).errors.text);
  assert.ok(checkNote({ text: "x".repeat(NOTE_MAX + 1) }).errors.text);
  const { value, errors } = checkNote({ text: "  See you at the top.  ", to: "fatu" });
  assert.deepEqual(errors, {});
  assert.deepEqual(value, { text: "See you at the top.", to: "Fatu" });
});

test("formatDate: event date, or 'To be announced' when not set", () => {
  assert.equal(formatDate("2026-12-12"), "12 Dec 2026");
  assert.equal(formatDate(null), "To be announced");
});

test("formatTime: always Freetown time, whatever the computer's clock", () => {
  assert.equal(formatTime("2026-12-05T13:52:00Z"), "5 Dec, 13:52");
});

test("cleanHand: only styles 0, 1 and 2 are allowed", () => {
  assert.equal(cleanHand(2), 2);
  for (const bad of [undefined, null, 3, -1, "1", { $gt: 0 }])
    assert.equal(cleanHand(bad), 0);
});

test("shortName keeps short names as they are", () => {
  assert.equal(shortName("Aminata K."), "Aminata K.");
  assert.equal(shortName("Aminata"), "Aminata");
});

test("initials and shortName for the wall", () => {
  assert.equal(initials("Aminata Kamara"), "AK");
  assert.equal(shortName("Manso Brima Marah"), "Manso M.");
});

test("sameName: word order and capitals don't matter, spelling does", () => {
  assert.ok(sameName("Marah Manso Brima", "manso brima marah"));
  assert.ok(!sameName("Manso Marah", "Manso Brima Marah"));
});
