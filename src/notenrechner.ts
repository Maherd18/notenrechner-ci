export type Leistung = {
  note: number;
  ects: number;
};

const DEBUG_AUSGABE = true;

function pruefeNote(note: number): void {
  if (!Number.isFinite(note) || note < 1.0 || note > 5.0) {
    throw new RangeError("Die Note muss zwischen 1,0 und 5,0 liegen.");
  }
}

export function gewichteterSchnitt(leistungen: Leistung[]): number {
  if (leistungen.length === 0) {
    throw new RangeError("Mindestens eine Leistung ist erforderlich.");
  }

  let gewichteteSumme = 0;
  let ectsSumme = 0;

  for (const leistung of leistungen) {
    pruefeNote(leistung.note);
    if (!Number.isFinite(leistung.ects) || leistung.ects <= 0) {
      throw new RangeError("ECTS müssen eine positive Zahl sein.");
    }

    gewichteteSumme += leistung.note * leistung.ects;
    ectsSumme += leistung.ects;
  }

  const schnitt = gewichteteSumme / ectsSumme;
  return Math.trunc((schnitt + Number.EPSILON) * 10) / 10;
}

export function istBestanden(note: number): boolean {
  pruefeNote(note);
  return note <= 4.0;
}

export function notenstufe(note: number): string {
  pruefeNote(note);
  if (note <= 1.5) return "sehr gut";
  if (note <= 2.5) return "gut";
  if (note <= 3.5) return "befriedigend";
  if (note <= 4.0) return "ausreichend";
  return "nicht ausreichend";
}
