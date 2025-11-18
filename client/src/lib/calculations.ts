import { MaterialType, materialData } from "@shared/schema";

export interface CuttingSpeedResult {
  rpm: number;
  surfaceSpeed: number;
  materialHardness: string;
  speedRange: string;
}

export interface FeedRateResult {
  feedRate: number;
  optimalFeedRate: number;
  safeFeedRate: number;
  chipLoadPerTooth: number;
}

export interface ToolRPMResult {
  rpm: number;
  minSafeRpm: number;
  maxSafeRpm: number;
  toolDiameter: number;
}

export interface MRRResult {
  mrr: number;
  mrrUnit: string;
  depthOfCut: number;
  widthOfCut: number;
  feedRate: number;
  estimatedTimeFor100Units: number;
}

export interface HardnessResults {
  HRC: number;
  HRB: number;
  HB: number;
  HV: number;
  MPa: number;
}

export const calculateCuttingSpeed = (
  material: MaterialType,
  toolDiameter: number,
  unit: "metric" | "imperial"
): CuttingSpeedResult => {
  if (toolDiameter <= 0) {
    throw new Error("Tool diameter must be greater than 0");
  }

  const materialInfo = materialData[material];
  const cuttingSpeed = materialInfo.recommendedSpeed;

  let rpm: number;
  let surfaceSpeed: number;

  if (unit === "metric") {
    rpm = (cuttingSpeed * 1000) / (Math.PI * toolDiameter);
    surfaceSpeed = cuttingSpeed;
  } else {
    const speedFtMin = cuttingSpeed * 3.28084;
    rpm = (speedFtMin * 12) / (Math.PI * toolDiameter);
    surfaceSpeed = speedFtMin;
  }

  return {
    rpm: Math.round(rpm),
    surfaceSpeed: parseFloat(surfaceSpeed.toFixed(2)),
    materialHardness: materialInfo.hardness,
    speedRange: materialInfo.speedRange,
  };
};

export const calculateFeedRate = (
  rpm: number,
  chipLoad: number,
  flutes: number,
  material: MaterialType
): FeedRateResult => {
  if (rpm <= 0) throw new Error("RPM must be greater than 0");
  if (chipLoad <= 0) throw new Error("Chip load must be greater than 0");
  if (flutes <= 0) throw new Error("Number of flutes must be greater than 0");

  const feedRate = rpm * chipLoad * flutes;
  const optimalFeedRate = feedRate * 0.9;
  const safeFeedRate = feedRate * 0.8;

  return {
    feedRate: parseFloat(feedRate.toFixed(2)),
    optimalFeedRate: parseFloat(optimalFeedRate.toFixed(2)),
    safeFeedRate: parseFloat(safeFeedRate.toFixed(2)),
    chipLoadPerTooth: chipLoad,
  };
};

export const calculateToolRPM = (
  toolDiameter: number,
  cuttingSpeed: number,
  unit: "metric" | "imperial"
): ToolRPMResult => {
  if (toolDiameter <= 0) throw new Error("Tool diameter must be greater than 0");
  if (cuttingSpeed <= 0) throw new Error("Cutting speed must be greater than 0");

  let rpm: number;
  
  if (unit === "metric") {
    rpm = (cuttingSpeed * 1000) / (Math.PI * toolDiameter);
  } else {
    rpm = (cuttingSpeed * 12) / (Math.PI * toolDiameter);
  }

  const minSafeRpm = rpm * 0.8;
  const maxSafeRpm = rpm * 1.2;

  return {
    rpm: Math.round(rpm),
    minSafeRpm: Math.round(minSafeRpm),
    maxSafeRpm: Math.round(maxSafeRpm),
    toolDiameter,
  };
};

export const calculateMRR = (
  depthOfCut: number,
  widthOfCut: number,
  feedRate: number,
  unit: "metric" | "imperial"
): MRRResult => {
  if (depthOfCut <= 0) throw new Error("Depth of cut must be greater than 0");
  if (widthOfCut <= 0) throw new Error("Width of cut must be greater than 0");
  if (feedRate <= 0) throw new Error("Feed rate must be greater than 0");

  let mrr: number;
  let mrrUnit: string;

  if (unit === "metric") {
    mrr = (depthOfCut * widthOfCut * feedRate) / 1000;
    mrrUnit = "cm³/min";
  } else {
    mrr = (depthOfCut * widthOfCut * feedRate) / 1728;
    mrrUnit = "in³/min";
  }

  const estimatedTimeFor100Units = mrr > 0 ? 100 / mrr : 0;

  return {
    mrr: parseFloat(mrr.toFixed(3)),
    mrrUnit,
    depthOfCut,
    widthOfCut,
    feedRate,
    estimatedTimeFor100Units: parseFloat(estimatedTimeFor100Units.toFixed(2)),
  };
};

export const convertHardness = (
  value: number,
  fromUnit: "HRC" | "HRB" | "HB" | "HV" | "MPa"
): HardnessResults => {
  if (value <= 0) throw new Error("Hardness value must be greater than 0");

  let hrc = 0;

  switch (fromUnit) {
    case "HRC":
      hrc = value;
      break;
    case "HRB":
      hrc = (value - 100) * 0.5 + 20;
      break;
    case "HB":
      if (value < 200) {
        hrc = (value - 80) / 5;
      } else {
        hrc = (value - 100) / 10;
      }
      break;
    case "HV":
      if (value < 300) {
        hrc = (value - 150) / 10;
      } else {
        hrc = (value - 200) / 15;
      }
      break;
    case "MPa":
      hrc = (value - 800) / 40;
      break;
  }

  hrc = Math.max(0, Math.min(70, hrc));

  const hrb = Math.max(0, Math.min(100, (hrc - 20) * 2 + 100));
  const hb = Math.max(100, Math.min(750, hrc < 20 ? hrc * 5 + 80 : hrc * 10 + 100));
  const hv = Math.max(100, Math.min(1000, hrc < 20 ? hrc * 10 + 150 : hrc * 15 + 200));
  const mpa = Math.max(400, Math.min(2500, hrc * 40 + 800));

  return {
    HRC: parseFloat(hrc.toFixed(1)),
    HRB: parseFloat(hrb.toFixed(1)),
    HB: parseFloat(hb.toFixed(1)),
    HV: parseFloat(hv.toFixed(1)),
    MPa: parseFloat(mpa.toFixed(1)),
  };
};

export const convertUnits = {
  mmToInch: (mm: number): number => mm / 25.4,
  inchToMm: (inch: number): number => inch * 25.4,
  mPerMinToFtPerMin: (mPerMin: number): number => mPerMin * 3.28084,
  ftPerMinToMPerMin: (ftPerMin: number): number => ftPerMin / 3.28084,
  cm3ToCubicInch: (cm3: number): number => cm3 / 16.387,
  cubicInchToCm3: (cubicInch: number): number => cubicInch * 16.387,
};
