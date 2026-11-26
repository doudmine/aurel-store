/**
 * ILLUSTRATIVE SAMPLE SPECIFICATIONS — FICTIONAL DATA.
 *
 * The mock catalogue does not publish audio specifications. These values are
 * invented for demonstration only, are keyed by mock product handle, and must
 * never be presented as measurements of a real product. Compatibility rules
 * read only from this table; when a value is absent the result is "unknown".
 */
import type { AudioSpecs } from "~/commerce/models/product";

export const sampleSpecs: Record<string, AudioSpecs> = {
  "sleek-sound-system-speaker": {
    frequencyResponse: "48 Hz – 22 kHz",
    impedance: "6 Ω",
    sensitivity: "87 dB / 2.83 V",
    powerHandling: "120 W",
    connectivity: ["Binding posts"],
    dimensions: "220 × 340 × 290 mm",
    weight: "8.4 kg",
  },
  "high-performance-speaker-in-mist-gray": {
    frequencyResponse: "42 Hz – 24 kHz",
    impedance: "4 Ω",
    sensitivity: "89 dB / 2.83 V",
    powerHandling: "150 W",
    connectivity: ["Binding posts", "Bi-wire"],
    dimensions: "240 × 380 × 310 mm",
    weight: "11.2 kg",
  },
  "high-fidelity-audio-speaker": {
    frequencyResponse: "38 Hz – 25 kHz",
    impedance: "8 Ω",
    sensitivity: "90 dB / 2.83 V",
    powerHandling: "200 W",
    connectivity: ["Binding posts"],
    dimensions: "260 × 420 × 340 mm",
    weight: "14.6 kg",
  },
  "integrated-stereo-amplifier-limited-edition": {
    powerHandling: "120 W / channel into 8 Ω",
    supportedImpedance: "4–8 Ω",
    hasPhonoInput: false,
    connectivity: ["RCA", "XLR", "Speaker terminals"],
    dimensions: "430 × 120 × 360 mm",
    weight: "12.8 kg",
  },
  "modern-audio-receiver": {
    powerHandling: "90 W / channel into 8 Ω",
    supportedImpedance: "4–8 Ω",
    hasPhonoInput: true,
    connectivity: ["RCA", "Optical", "Coaxial", "Speaker terminals"],
    formats: ["PCM", "Dolby Digital"],
    dimensions: "430 × 110 × 340 mm",
    weight: "10.1 kg",
  },
  "high-fidelity-audio-amplifier": {
    powerHandling: "180 W / channel into 8 Ω",
    supportedImpedance: "2–8 Ω",
    hasPhonoInput: false,
    connectivity: ["XLR", "RCA", "Speaker terminals"],
    dimensions: "450 × 150 × 390 mm",
    weight: "18.3 kg",
  },
  "portable-high-fidelity-headphone-amplifier": {
    impedance: "16 – 300 Ω",
    supportedImpedance: "16–300 Ω",
    powerHandling: "1.2 W into 32 Ω",
    connectivity: ["3.5 mm", "USB-C"],
    formats: ["PCM up to 24-bit / 192 kHz"],
    dimensions: "120 × 22 × 70 mm",
    weight: "0.24 kg",
  },
  "graphite-desktop-amplifier-with-balanced-output": {
    impedance: "16 – 600 Ω",
    supportedImpedance: "16–600 Ω",
    powerHandling: "2.4 W into 32 Ω",
    connectivity: ["XLR balanced", "6.35 mm", "USB-C"],
    formats: ["PCM up to 32-bit / 384 kHz", "DSD256"],
    dimensions: "210 × 58 × 180 mm",
    weight: "1.9 kg",
  },
  "brushed-steel-turntable": {
    formats: ["33⅓ rpm", "45 rpm"],
    connectivity: ["RCA", "Ground"],
    dimensions: "450 × 140 × 360 mm",
    weight: "9.7 kg",
  },
  "obsidian-black-audiophile-turntable-with-glass-platter": {
    formats: ["33⅓ rpm", "45 rpm"],
    connectivity: ["RCA", "Ground", "USB"],
    dimensions: "470 × 150 × 380 mm",
    weight: "12.4 kg",
  },
  "platine-en-metal-brosse-plateau-acrylique": {
    formats: ["33⅓ rpm", "45 rpm"],
    connectivity: ["RCA", "Ground"],
    dimensions: "440 × 130 × 350 mm",
    weight: "8.9 kg",
  },
  "over-ear-studio-headphones": {
    frequencyResponse: "15 Hz – 28 kHz",
    impedance: "32 Ω",
    sensitivity: "102 dB / mW",
    connectivity: ["3.5 mm", "6.35 mm adapter"],
    weight: "0.32 kg",
  },
  "premium-over-ear-headphones-with-soft-silver-accents": {
    frequencyResponse: "10 Hz – 30 kHz",
    impedance: "48 Ω",
    sensitivity: "100 dB / mW",
    connectivity: ["3.5 mm", "USB-C"],
    formats: ["PCM up to 24-bit / 192 kHz"],
    weight: "0.38 kg",
  },
  "compact-digital-audio-interface": {
    connectivity: ["USB-C", "XLR / TRS combo", "Headphone out"],
    formats: ["PCM up to 24-bit / 192 kHz"],
    dimensions: "180 × 45 × 130 mm",
    weight: "0.86 kg",
  },
};

export function specsForHandle(handle: string): AudioSpecs | null {
  return sampleSpecs[handle] ?? null;
}
