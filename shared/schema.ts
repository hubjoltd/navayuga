import { z } from "zod";
import { createInsertSchema } from "drizzle-zod";

export const materialTypes = [
  "Low Carbon Steel",
  "Medium Carbon Steel",
  "High Carbon Steel",
  "Stainless Steel (Austenitic)",
  "Stainless Steel (Ferritic)",
  "Tool Steel",
  "Aluminum (Soft)",
  "Aluminum (Hard)",
  "Brass",
  "Bronze",
  "Copper",
  "Cast Iron (Gray)",
  "Cast Iron (Ductile)",
  "Titanium",
  "Plastics (Soft)",
  "Plastics (Hard)",
] as const;

export type MaterialType = typeof materialTypes[number];

export const materialData: Record<MaterialType, { speedRange: string; hardness: string; recommendedSpeed: number }> = {
  "Low Carbon Steel": { speedRange: "80-120 m/min", hardness: "120-180 HB", recommendedSpeed: 100 },
  "Medium Carbon Steel": { speedRange: "60-90 m/min", hardness: "180-220 HB", recommendedSpeed: 75 },
  "High Carbon Steel": { speedRange: "40-70 m/min", hardness: "220-280 HB", recommendedSpeed: 55 },
  "Stainless Steel (Austenitic)": { speedRange: "50-80 m/min", hardness: "150-200 HB", recommendedSpeed: 65 },
  "Stainless Steel (Ferritic)": { speedRange: "60-90 m/min", hardness: "140-180 HB", recommendedSpeed: 75 },
  "Tool Steel": { speedRange: "30-50 m/min", hardness: "200-250 HB", recommendedSpeed: 40 },
  "Aluminum (Soft)": { speedRange: "200-400 m/min", hardness: "20-40 HB", recommendedSpeed: 300 },
  "Aluminum (Hard)": { speedRange: "150-250 m/min", hardness: "80-120 HB", recommendedSpeed: 200 },
  "Brass": { speedRange: "100-180 m/min", hardness: "60-100 HB", recommendedSpeed: 140 },
  "Bronze": { speedRange: "80-140 m/min", hardness: "80-120 HB", recommendedSpeed: 110 },
  "Copper": { speedRange: "100-150 m/min", hardness: "40-80 HB", recommendedSpeed: 125 },
  "Cast Iron (Gray)": { speedRange: "60-100 m/min", hardness: "180-220 HB", recommendedSpeed: 80 },
  "Cast Iron (Ductile)": { speedRange: "50-90 m/min", hardness: "140-200 HB", recommendedSpeed: 70 },
  "Titanium": { speedRange: "30-60 m/min", hardness: "250-350 HB", recommendedSpeed: 45 },
  "Plastics (Soft)": { speedRange: "150-300 m/min", hardness: "N/A", recommendedSpeed: 225 },
  "Plastics (Hard)": { speedRange: "100-200 m/min", hardness: "N/A", recommendedSpeed: 150 },
};

export const drillSizes = {
  metric: [
    { size: "M3", tapDrill: "2.5mm", decimal: 2.5 },
    { size: "M4", tapDrill: "3.3mm", decimal: 3.3 },
    { size: "M5", tapDrill: "4.2mm", decimal: 4.2 },
    { size: "M6", tapDrill: "5.0mm", decimal: 5.0 },
    { size: "M8", tapDrill: "6.8mm", decimal: 6.8 },
    { size: "M10", tapDrill: "8.5mm", decimal: 8.5 },
    { size: "M12", tapDrill: "10.2mm", decimal: 10.2 },
    { size: "M14", tapDrill: "12.0mm", decimal: 12.0 },
    { size: "M16", tapDrill: "14.0mm", decimal: 14.0 },
    { size: "M20", tapDrill: "17.5mm", decimal: 17.5 },
    { size: "M24", tapDrill: "21.0mm", decimal: 21.0 },
  ],
  imperial: [
    { size: "1/4-20 UNC", tapDrill: "#7 (0.201\")", decimal: 0.201 },
    { size: "1/4-28 UNF", tapDrill: "#3 (0.213\")", decimal: 0.213 },
    { size: "5/16-18 UNC", tapDrill: "F (0.257\")", decimal: 0.257 },
    { size: "5/16-24 UNF", tapDrill: "I (0.272\")", decimal: 0.272 },
    { size: "3/8-16 UNC", tapDrill: "5/16\" (0.3125\")", decimal: 0.3125 },
    { size: "3/8-24 UNF", tapDrill: "Q (0.332\")", decimal: 0.332 },
    { size: "1/2-13 UNC", tapDrill: "27/64\" (0.4219\")", decimal: 0.4219 },
    { size: "1/2-20 UNF", tapDrill: "29/64\" (0.4531\")", decimal: 0.4531 },
    { size: "5/8-11 UNC", tapDrill: "17/32\" (0.5312\")", decimal: 0.5312 },
    { size: "3/4-10 UNC", tapDrill: "21/32\" (0.6562\")", decimal: 0.6562 },
  ],
};

export const hardnessConversions = {
  rockwellC: { min: 20, max: 70 },
  rockwellB: { min: 0, max: 100 },
  brinell: { min: 100, max: 750 },
  vickers: { min: 100, max: 1000 },
  tensile: { min: 400, max: 2500 },
};

export type CuttingSpeedInput = {
  material: MaterialType;
  toolDiameter: number;
  cuttingSpeed?: number;
  unit: "metric" | "imperial";
};

export type FeedRateInput = {
  rpm: number;
  chipLoad: number;
  flutes: number;
  material: MaterialType;
};

export type ToolDiameterRPMInput = {
  toolDiameter: number;
  cuttingSpeed: number;
  unit: "metric" | "imperial";
};

export type MRRInput = {
  depthOfCut: number;
  widthOfCut: number;
  feedRate: number;
  cuttingSpeed: number;
  unit: "metric" | "imperial";
};

export type HardnessInput = {
  value: number;
  fromUnit: "HRC" | "HRB" | "HB" | "HV" | "MPa";
};

export const cuttingSpeedSchema = z.object({
  material: z.enum(materialTypes as [string, ...string[]]),
  toolDiameter: z.number().positive("Tool diameter must be greater than 0"),
  cuttingSpeed: z.number().positive().optional(),
  unit: z.enum(["metric", "imperial"]),
});

export const feedRateSchema = z.object({
  rpm: z.number().positive("RPM must be greater than 0"),
  chipLoad: z.number().positive("Chip load must be greater than 0").max(1, "Chip load seems too large (max 1mm)"),
  flutes: z.number().int().min(1, "Must have at least 1 flute").max(20, "Too many flutes"),
  material: z.enum(materialTypes as [string, ...string[]]),
});

export const toolDiameterRPMSchema = z.object({
  toolDiameter: z.number().positive("Tool diameter must be greater than 0"),
  cuttingSpeed: z.number().positive("Cutting speed must be greater than 0"),
  unit: z.enum(["metric", "imperial"]),
});

export const mrrSchema = z.object({
  depthOfCut: z.number().positive("Depth of cut must be greater than 0"),
  widthOfCut: z.number().positive("Width of cut must be greater than 0"),
  feedRate: z.number().positive("Feed rate must be greater than 0"),
  cuttingSpeed: z.number().positive().optional(),
  unit: z.enum(["metric", "imperial"]),
});

export const hardnessSchema = z.object({
  value: z.number().positive("Hardness value must be greater than 0"),
  fromUnit: z.enum(["HRC", "HRB", "HB", "HV", "MPa"]),
});
