import { google } from "googleapis";
import {
  dealersFromRows,
  salesFromRows,
  SheetsConfigurationError,
  SheetsContractError,
  SheetsUnavailableError,
  type DealerRecord,
  type SalesRecord,
} from "@/lib/google-sheets/contracts";

function getConfig() {
  const { GOOGLE_PROJECT_ID, GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GRWM_SPREADSHEET_ID } = process.env;
  if (!GOOGLE_PROJECT_ID || !GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GRWM_SPREADSHEET_ID) {
    throw new SheetsConfigurationError();
  }
  return { projectId: GOOGLE_PROJECT_ID, clientEmail: GOOGLE_CLIENT_EMAIL, privateKey: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"), spreadsheetId: GRWM_SPREADSHEET_ID };
}

async function readRows(range: string) {
  const config = getConfig();
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: { client_email: config.clientEmail, private_key: config.privateKey },
      projectId: config.projectId,
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });
    const sheets = google.sheets({ version: "v4", auth });
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: config.spreadsheetId,
      range,
      valueRenderOption: "FORMATTED_VALUE",
    });
    return (response.data.values ?? []) as unknown[][];
  } catch (error) {
    if (error instanceof SheetsContractError) throw error;
    throw new SheetsUnavailableError();
  }
}

export async function getSalesRoster(): Promise<SalesRecord[]> {
  return salesFromRows(await readRows("'Nama Sales'!A1:E"));
}

export async function getSalesByHondaId(hondaId: string) {
  if (!/^\d{1,12}$/.test(hondaId)) return null;
  const matches = (await getSalesRoster()).filter((sales) => sales.hondaId === hondaId);
  if (matches.length > 1) throw new SheetsContractError("Honda ID is duplicated.");
  return matches[0] ?? null;
}

export async function getDealerDirectory(): Promise<DealerRecord[]> {
  return dealersFromRows(await readRows("'Nama Dealer'!A1:B"));
}
