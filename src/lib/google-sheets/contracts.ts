export type SalesRecord = {
  dealerCode: string;
  hondaId: string;
  name: string;
  position: string;
  email: string;
};

export type DealerRecord = { code: string; name: string };

export class SheetsConfigurationError extends Error {
  constructor() {
    super("Google Sheets access is not configured.");
    this.name = "SheetsConfigurationError";
  }
}

export class SheetsContractError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SheetsContractError";
  }
}

export class SheetsUnavailableError extends Error {
  constructor() {
    super("Google Sheets is temporarily unavailable.");
    this.name = "SheetsUnavailableError";
  }
}

export function normalizeHeader(value: unknown) {
  return String(value ?? "").trim().toUpperCase().replace(/\s+/g, " ");
}

export function indexHeaders(values: unknown[], required: string[]) {
  const headers = values.map(normalizeHeader);
  const names = headers.filter(Boolean);
  if (new Set(names).size !== names.length) {
    throw new SheetsContractError("Duplicate sheet header.");
  }

  const indexes = new Map(headers.map((header, index) => [header, index]));
  const missing = required.filter((header) => !indexes.has(normalizeHeader(header)));
  if (missing.length) throw new SheetsContractError("Required sheet headers are missing.");
  return indexes;
}

export function salesFromRows(values: unknown[][]): SalesRecord[] {
  if (!values.length) throw new SheetsContractError("Sales sheet is empty.");
  const columns = indexHeaders(values[0], ["KODE DEALER", "HONDA ID", "NAMA KARYAWAN", "JABATAN", "EMAIL"]);
  const read = (row: unknown[], header: string) => String(row[columns.get(header)!] ?? "").trim();
  const records = values.slice(1)
    .filter((row) => row.some((cell) => String(cell ?? "").trim()))
    .map((row) => ({
      dealerCode: read(row, "KODE DEALER"),
      hondaId: read(row, "HONDA ID"),
      name: read(row, "NAMA KARYAWAN"),
      position: read(row, "JABATAN"),
      email: read(row, "EMAIL").toLowerCase(),
    }));

  const ids = records.map((record) => record.hondaId);
  if (ids.some((id) => !/^\d{1,12}$/.test(id)) || new Set(ids).size !== ids.length) {
    throw new SheetsContractError("Sales identifiers are invalid or duplicated.");
  }
  return records;
}

export function dealersFromRows(values: unknown[][]): DealerRecord[] {
  if (!values.length) throw new SheetsContractError("Dealer sheet is empty.");
  const columns = indexHeaders(values[0], ["KODE DEALER", "NAMA DEALER"]);
  const records = values.slice(1)
    .filter((row) => row.some((cell) => String(cell ?? "").trim()))
    .map((row) => ({
      code: String(row[columns.get("KODE DEALER")!] ?? "").trim(),
      name: String(row[columns.get("NAMA DEALER")!] ?? "").trim(),
    }));
  const codes = records.map((record) => record.code);
  if (codes.some((code) => !code) || new Set(codes).size !== codes.length) {
    throw new SheetsContractError("Dealer codes are duplicated.");
  }
  return records;
}
