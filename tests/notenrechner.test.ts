import { describe, expect, it } from "vitest";
import {
  gewichteterSchnitt,
  istBestanden,
  notenstufe,
  type Leistung,
} from "../src/notenrechner";

describe("gewichteterSchnitt", () => {
  it("berechnet den nach ECTS gewichteten Schnitt und schneidet ab", () => {
    const leistungen: Leistung[] = [
      { note: 1.7, ects: 6 },
      { note: 2.3, ects: 3 },
    ];

    expect(gewichteterSchnitt(leistungen)).toBe(1.9);
  });

  it("wirft bei einer leeren Liste einen Fehler", () => {
    expect(() => gewichteterSchnitt([])).toThrow(RangeError);
  });

  it("weist ungültige ECTS zurück", () => {
    expect(() => gewichteterSchnitt([{ note: 2.0, ects: 0 }])).toThrow(
      RangeError,
    );
  });
});

describe("istBestanden", () => {
  it.each([
    { note: 4.0, erwartet: true },
    { note: 4.1, erwartet: false },
  ])("ordnet Note $note korrekt ein", ({ note, erwartet }) => {
    expect(istBestanden(note)).toBe(erwartet);
  });

  it("weist ungültige Noten zurück", () => {
    expect(() => istBestanden(0)).toThrow(RangeError);
  });
});

describe("notenstufe", () => {
  it.each([
    { note: 1.0, erwartet: "sehr gut" },
    { note: 1.5, erwartet: "sehr gut" },
    { note: 1.6, erwartet: "gut" },
    { note: 2.5, erwartet: "gut" },
    { note: 2.6, erwartet: "befriedigend" },
    { note: 3.5, erwartet: "befriedigend" },
    { note: 3.6, erwartet: "ausreichend" },
    { note: 4.0, erwartet: "ausreichend" },
    { note: 4.3, erwartet: "nicht ausreichend" },
    { note: 5.0, erwartet: "nicht ausreichend" },
  ])("ordnet Note $note als $erwartet ein", ({ note, erwartet }) => {
    expect(notenstufe(note)).toBe(erwartet);
  });

  it("wirft bei einer ungültigen Note einen Fehler", () => {
    expect(() => notenstufe(6.0)).toThrow(RangeError);
  });
});
