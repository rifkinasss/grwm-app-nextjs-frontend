import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { groomingStandards, journeyStages } from "../src/features/sales/journey/content.ts";

test("Sales Journey retains all seven stages, grooming standards and local illustrations", async () => {
  assert.deepEqual(journeyStages.map(({ id }) => id), [
    "grooming", "persiapan", "follow-up", "layanan-konsumen", "penjualan-cdb", "after-sales", "repeat-order",
  ]);
  assert.deepEqual(journeyStages.map(({ tasks }) => tasks.length), [0, 5, 5, 5, 5, 5, 5]);
  assert.equal(groomingStandards.length, 5);

  for (const { image } of journeyStages) {
    const asset = await readFile(new URL(`../public${image}`, import.meta.url));
    assert.equal(asset.toString("ascii", 8, 12), "WEBP", image);
  }
});
