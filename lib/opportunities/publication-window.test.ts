import assert from "node:assert/strict";
import test from "node:test";
import { publicationWindow } from "./publication-window.ts";

test("publication uses Saudi date and a valid deadline", () => {
  assert.deepEqual(publicationWindow(7, new Date("2026-12-21T22:00:00Z")), {
    application_days: 7, application_start_date: "2026-12-22", application_deadline: "2026-12-29",
  });
});
test("invalid or missing durations fall back to 30 days", () => {
  for (const days of [null, undefined, -1, 0, 91, 1.5]) {
    assert.equal(publicationWindow(days, new Date("2026-12-21T00:00:00Z")).application_deadline, "2027-01-20");
  }
});
