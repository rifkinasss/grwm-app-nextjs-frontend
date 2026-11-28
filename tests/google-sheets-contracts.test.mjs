import test from "node:test";
import assert from "node:assert/strict";
import { dealersFromRows, salesFromRows, SheetsContractError } from "../src/lib/google-sheets/contracts.ts";

test("sales contract preserves formatted Honda IDs and normalizes email", () => {
  const rows = salesFromRows([
    ["KODE DEALER", "HONDA ID", "NAMA KARYAWAN", "JABATAN", "EMAIL"],
    ["001", "00042", "Nama", "Sales Counter", "NAME@example.test"],
  ]);
  assert.equal(rows[0].hondaId, "00042");
  assert.equal(rows[0].dealerCode, "001");
  assert.equal(rows[0].email, "name@example.test");
});

test("sales contract rejects missing or duplicate Honda IDs", () => {
  const headers = ["KODE DEALER", "HONDA ID", "NAMA KARYAWAN", "JABATAN", "EMAIL"];
  assert.throws(() => salesFromRows([headers, ["001", "", "Nama", "Role", "a@example.test"]]), SheetsContractError);
  assert.throws(() => salesFromRows([headers, ["001", "42", "A", "Role", "a@example.test"], ["001", "42", "B", "Role", "b@example.test"]]), SheetsContractError);
});

test("dealer directory rejects blank and duplicate codes", () => {
  assert.throws(() => dealersFromRows([["KODE DEALER", "Nama Dealer"], ["", "Dealer"]]), SheetsContractError);
  assert.throws(() => dealersFromRows([["KODE DEALER", "Nama Dealer"], ["001", "A"], ["001", "B"]]), SheetsContractError);
});
