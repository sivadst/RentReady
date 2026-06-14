export function getStateRights(state: string): string {
  const rights: Record<string, string> = {
    CA: "Landlord must return deposit within 21 days of move-out with itemized deductions. Max deposit = 2 months rent. Civil Code §1950.5.",
    NY: "Landlord must return deposit within 14 days with itemized statement. Failure = forfeit right to any deductions. GOL §7-108.",
    TX: "Landlord must return within 30 days. Bad faith withholding = 3x deposit + attorney fees. Prop. Code §92.109.",
    FL: "Landlord must return within 15 days, or send written claim within 30 days. Statute §83.49.",
  };
  return rights[state.toUpperCase()] ?? "Check your state's landlord-tenant statutes for deposit return deadlines and penalties.";
}
