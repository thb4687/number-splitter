import { describe, expect, it } from "vitest";
import { normalizeDigits, splitNumbers } from "./number-splitter";

describe("number splitter", () => {
  it("splits exactly 14 digits into 5–5–4 groups", () => {
    expect(splitNumbers("12345678901234")).toEqual(["12345", "67890", "1234"]);
  });

  it("preserves leading zeros", () => {
    expect(splitNumbers("00001000020003")).toEqual(["00001", "00002", "0003"]);
  });

  it("supports Arabic-Indic digits", () => {
    expect(splitNumbers("١٢٣٤٥٦٧٨٩٠١٢٣٤")).toEqual(["12345", "67890", "1234"]);
  });

  it("supports Eastern Arabic-Indic and mixed digits", () => {
    expect(normalizeDigits("۰۱٢3۴۵٦۷۸۹")).toBe("0123456789");
  });

  it("ignores separators and other non-digit characters", () => {
    expect(splitNumbers("12345-67890 1234")).toEqual(["12345", "67890", "1234"]);
  });

  it.each(["", "123", "1234567890123", "123456789012345", "abc"])(
    "rejects input with the wrong number of digits: %s",
    input => expect(splitNumbers(input)).toBeNull()
  );
});
