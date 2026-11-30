// Credential issuers with a public lookup (checked 30 Nov 2026 in a browser):
// - BOC (athletic trainers): public registry, search by first/last name or certification number.
// - NSCA (CSCS, NSCA-CPT and others): public directory of certified people, search by name.
// The Assist doesn't search these registries itself (fragile, and it may break their terms). It shows the
// credential and links to the issuer's own lookup so an employer can check it in a minute.
// "other" = any other issuer: shown as "added by", with no lookup link.
export const ISSUERS = {
  boc: { name: "BOC", lookup: "https://boc.quadterion.app/registries" },
  nsca: { name: "NSCA", lookup: "https://directory.nsca.com/" }
};
export const ISSUER_KEYS = ["boc", "nsca", "other"];
export const issuerName = (it) => ISSUERS[it.cred_issuer]?.name || it.ref_org || "";
