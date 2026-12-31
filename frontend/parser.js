(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.CINParser = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const STATE_CODES = {
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CG: "Chhattisgarh",
    CH: "Chandigarh",
    DD: "Daman and Diu",
    DH: "Dadra and Nagar Haveli and Daman and Diu",
    DL: "Delhi",
    GA: "Goa",
    GJ: "Gujarat",
    HP: "Himachal Pradesh",
    HR: "Haryana",
    JH: "Jharkhand",
    JK: "Jammu and Kashmir",
    KA: "Karnataka",
    KL: "Kerala",
    LA: "Ladakh",
    LD: "Lakshadweep",
    MH: "Maharashtra",
    ML: "Meghalaya",
    MN: "Manipur",
    MP: "Madhya Pradesh",
    MZ: "Mizoram",
    NL: "Nagaland",
    OR: "Odisha",
    PB: "Punjab",
    PY: "Puducherry",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TG: "Telangana",
    TN: "Tamil Nadu",
    TR: "Tripura",
    UP: "Uttar Pradesh",
    UK: "Uttarakhand",
    UR: "Uttarakhand",
    WB: "West Bengal"
  };

  const COMPANY_TYPES = {
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company",
    GOI: "Government Company",
    GAP: "Government Company",
    GAT: "Government Company",
    SGC: "State Government Company",
    NPL: "Section 8 / Not-for-Profit Company",
    FTC: "Foreign Company",
    FLC: "Foreign Company",
    UEN: "Company Limited by Guarantee",
    LLC: "Limited Liability Company"
  };

  function currentYear() {
    return new Date().getFullYear();
  }

  function parseCIN(raw) {
    const original = raw;
    const value = raw.trim().toUpperCase().replace(/\s+/g, "");
    const errors = [];

    if (!value) {
      return { original, normalized: value, kind: "CIN", valid: false, errors: ["Identifier is empty"] };
    }

    if (value.length !== 21) {
      errors.push(`CIN must contain exactly 21 characters; this one has ${value.length}.`);
    }

    if (!/^L|^U/.test(value)) {
      if (value.length >= 1) errors.push("Character 1 must be L (listed) or U (unlisted).");
    } else if (!/^[LU]/.test(value)) {
      errors.push("Character 1 must be L (listed) or U (unlisted).");
    }

    if (!/^[LU]/.test(value)) {
      // Listing status is reported above.
    } else {
      const listing = value[0];
      if (listing !== "L" && listing !== "U") {
        errors.push("Character 1 must be L (listed) or U (unlisted).");
      }
    }

    if (value.length >= 6 && !/^\d{5}$/.test(value.slice(1, 6))) {
      errors.push("Characters 2–6 must be a 5-digit industry code.");
    }

    const stateCode = value.slice(6, 8);
    if (value.length >= 8 && !STATE_CODES[stateCode]) {
      errors.push(`Characters 7–8 contain unknown state code "${stateCode}".`);
    }

    const yearText = value.slice(8, 12);
    if (value.length >= 12) {
      if (!/^\d{4}$/.test(yearText)) {
        errors.push("Characters 9–12 must be a 4-digit year.");
      } else {
        const year = Number(yearText);
        if (year < 1800 || year > currentYear()) {
          errors.push(`Year of incorporation "${yearText}" is outside 1800–${currentYear()}.`);
        }
      }
    }

    const typeCode = value.slice(12, 15);
    if (value.length >= 15) {
      if (!/^[A-Z]{3}$/.test(typeCode)) {
        errors.push("Characters 13–15 must be a 3-letter company type code.");
      } else if (!COMPANY_TYPES[typeCode]) {
        errors.push(`Unknown company type code "${typeCode}" at characters 13–15.`);
      }
    }

    if (value.length >= 21 && !/^\d{6}$/.test(value.slice(15, 21))) {
      errors.push("Characters 16–21 must be a 6-digit registration number.");
    }

    if (value.length < 21) {
      // Add only section-specific messages above; keep a useful final status.
    }

    const valid = errors.length === 0;
    const listing = /^[LU]/.test(value) ? (value[0] === "L" ? "Listed" : "Unlisted") : "—";
    const state = STATE_CODES[stateCode] || "—";
    const year = /^\d{4}$/.test(yearText) ? yearText : "—";
    const type = COMPANY_TYPES[typeCode] || (typeCode ? `Unknown (${typeCode})` : "—");

    return {
      original,
      normalized: value,
      kind: "CIN",
      valid,
      listing,
      state,
      stateCode,
      year,
      industryCode: value.length >= 6 ? value.slice(1, 6) : "—",
      typeCode,
      type,
      registrationNumber: value.length >= 21 ? value.slice(15, 21) : "—",
      errors
    };
  }

  function parseLLPIN(raw) {
    const original = raw;
    const value = raw.trim().toUpperCase().replace(/\s+/g, "");
    const errors = [];
    const regex = /^[A-Z]{3}-\d{4}$/;

    if (!value) errors.push("Identifier is empty.");
    else {
      if (!regex.test(value)) {
        if (/^[A-Z]{3}\d{4}$/.test(value)) {
          errors.push('LLPIN is missing the hyphen; the format is AAA-1234.');
        } else if (!/^[A-Z]/.test(value)) {
          errors.push("Characters 1–3 must be three letters.");
        } else if (value.length !== 8) {
          errors.push(`LLPIN must contain exactly 8 characters including the hyphen; this one has ${value.length}.`);
        } else if (!/^[A-Z]{3}-/.test(value)) {
          errors.push("Characters 1–3 must be three letters and character 4 must be a hyphen.");
        } else if (!/^\d{4}$/.test(value.slice(4))) {
          errors.push("Characters 5–8 must be four digits.");
        }
      }
    }

    return {
      original,
      normalized: value,
      kind: "LLPIN",
      valid: errors.length === 0,
      listing: "—",
      state: "—",
      year: "—",
      industryCode: "—",
      type: "Limited Liability Partnership",
      typeCode: "LLP",
      registrationNumber: value.length === 8 ? value.slice(4) : "—",
      errors
    };
  }

  function parseIdentifier(raw) {
    const compact = String(raw).trim().toUpperCase().replace(/\s+/g, "");
    if (/^[A-Z]{3}-?\d{4}$/.test(compact)) return parseLLPIN(raw);
    return parseCIN(raw);
  }

  return { STATE_CODES, COMPANY_TYPES, parseCIN, parseLLPIN, parseIdentifier };
});
