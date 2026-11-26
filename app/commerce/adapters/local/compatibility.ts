/**
 * Documented, conservative compatibility rules for the system builder.
 * Every rule reads only explicit fields from the sample specification overlay.
 * Missing data produces "unknown" — never an inferred compatibility claim.
 */
import type { Product } from "~/commerce/models/product";

export type SystemSlot =
  | "speakers"
  | "amplifier"
  | "digital-source"
  | "analog-source"
  | "accessories";

export type CompatibilityStatus = "compatible" | "caution" | "unknown";

export type CompatibilityCheck = {
  id: string;
  label: string;
  status: CompatibilityStatus;
  detail: string;
};

export const SYSTEM_SLOTS: Array<{
  id: SystemSlot;
  label: string;
  category: Product["category"];
}> = [
  { id: "speakers", label: "Loudspeakers", category: "loudspeakers" },
  { id: "amplifier", label: "Amplification", category: "amplification" },
  { id: "digital-source", label: "Digital source", category: "digital-audio" },
  { id: "analog-source", label: "Analog source", category: "analog" },
  { id: "accessories", label: "Accessories", category: "accessories" },
];

function firstNumber(value: string | undefined): number | null {
  if (!value) return null;
  const match = value.match(/\d+(?:\.\d+)?/);
  return match ? Number.parseFloat(match[0]) : null;
}

function impedanceRange(value: string | undefined): [number, number] | null {
  if (!value) return null;
  const numbers = value.match(/\d+(?:\.\d+)?/g);
  if (!numbers || numbers.length < 2) return null;
  return [Number.parseFloat(numbers[0]), Number.parseFloat(numbers[1])];
}

function check(
  id: string,
  label: string,
  status: CompatibilityStatus,
  detail: string,
): CompatibilityCheck {
  return { id, label, status, detail };
}

export function evaluateSystem(selections: Partial<Record<SystemSlot, Product>>): CompatibilityCheck[] {
  const results: CompatibilityCheck[] = [];
  const speaker = selections.speakers;
  const amplifier = selections.amplifier;
  const analogSource = selections["analog-source"];

  if (speaker && amplifier) {
    const speakerOhms = firstNumber(speaker.specs?.impedance);
    const supported = impedanceRange(amplifier.specs?.supportedImpedance);

    if (speakerOhms !== null && supported) {
      const [min, max] = supported;
      results.push(
        check(
          "impedance",
          "Impedance",
          speakerOhms >= min && speakerOhms <= max ? "compatible" : "caution",
          `Speaker: ${speaker.specs?.impedance}. Amplifier supports ${amplifier.specs?.supportedImpedance}.`,
        ),
      );
    } else {
      results.push(
        check(
          "impedance",
          "Impedance",
          "unknown",
          "Both products are selected, but the impedance range is not published in the sample specifications.",
        ),
      );
    }

    const speakerWatts = firstNumber(speaker.specs?.powerHandling);
    const ampWatts = firstNumber(amplifier.specs?.powerHandling);

    if (speakerWatts !== null && ampWatts !== null && speakerWatts > 0) {
      const ratio = ampWatts / speakerWatts;
      results.push(
        check(
          "power",
          "Power headroom",
          ratio >= 0.5 && ratio <= 2 ? "compatible" : "caution",
          `Amplifier: ${amplifier.specs?.powerHandling}. Speaker: ${speaker.specs?.powerHandling}.`,
        ),
      );
    } else {
      results.push(
        check(
          "power",
          "Power headroom",
          "unknown",
          "Power figures are not published for both products in the sample specifications.",
        ),
      );
    }
  }

  if (analogSource && amplifier) {
    const phono = amplifier.specs?.hasPhonoInput;
    results.push(
      check(
        "phono",
        "Phono stage",
        phono === true ? "compatible" : phono === false ? "caution" : "unknown",
        phono === true
          ? "The amplifier has a phono input in the sample specifications."
          : phono === false
            ? "The amplifier does not have a phono input in the sample specifications; an external stage would be needed."
            : "Phono input information is not published in the sample specifications.",
      ),
    );
  }

  return results;
}
