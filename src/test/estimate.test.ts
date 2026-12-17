import { describe, it, expect } from "vitest";
import { catalogue, estimate, selectionFromRequest } from "@/lib/estimate";
import { quoteMessage, whatsappUrl } from "@/lib/whatsapp";

describe("Budget calculator", () => {
  it("uses the listed prices and never double counts a selection", () => {
    expect(
      estimate([
        "START",
        "START",
        "GOOGLE BUSINESS PROFILE",
        "CARE",
        "PROMO BUSINESS",
        "GOOGLE BOOST",
      ]),
    ).toMatchObject({
      once: 848,
      monthly: 1097,
      firstMonth: 1945,
    });
  });
  it("keeps one-time promotion distinct from subscriptions", () => {
    expect(estimate(["BUSINESS", "PROMO START"])).toMatchObject({
      once: 1298,
      monthly: 0,
      firstMonth: 1298,
    });
    expect(estimate(["PROMO PRO", "CARE"])).toMatchObject({
      once: 0,
      monthly: 998,
      firstMonth: 998,
    });
    expect(estimate([])).toEqual({ once: 0, monthly: 0, firstMonth: 0, request: "" });
  });
  it("preserves the contact value and billing frequency of each package", () => {
    for (const pkg of catalogue) {
      const calc = estimate([pkg.name]);
      expect(calc.request).toBe(pkg.formValue);
      expect(pkg.monthly).toBe(pkg.unit.includes("lună"));
      expect(calc.firstMonth).toBe(Number(pkg.price));
    }
  });
  it("keeps package choices, punctuation and diacritics in the WhatsApp draft", () => {
    const choice = estimate(["START", "PROMO START", "GOOGLE BUSINESS PROFILE"]);
    const message = quoteMessage({
      packageName: choice.request,
      name: "Ana",
      email: "",
      details: "O cafenea în Iași & un meniu.",
    });
    expect(new URL(whatsappUrl(message)).searchParams.get("text")).toBe(message);
    expect(message).toContain(
      "Website - START + Marketing - PROMO START (299 lei) + Marketing - GOOGLE BUSINESS PROFILE (149 lei)",
    );
  });
});

it("restores shared estimates without unknown or contradictory options", () => {
  const combined = estimate(["START", "PROMO START", "GOOGLE BOOST", "CARE"]).request;
  expect(selectionFromRequest(combined + " + Website - BUSINESS + made up")).toEqual([
    "START",
    "CARE",
    "PROMO START",
    "GOOGLE BOOST",
  ]);
  expect(selectionFromRequest()).toEqual([]);
});
