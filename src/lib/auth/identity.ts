export type LoginIdentity = {
  id: string;
  role: "sales" | "admin";
  account_status: "active" | "inactive";
};

export function resolveLoginIdentity(sales: LoginIdentity | null, admin: LoginIdentity | null) {
  if (sales && sales.role !== "sales") return null;
  if (admin && admin.role !== "admin") return null;
  const matches = [sales, admin].filter((profile): profile is LoginIdentity => profile !== null);
  return matches.length === 1 ? matches[0] : null;
}
