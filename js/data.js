/* Demo data foundation — Omega class, repairs, VIN specs, ZIP climate */
const DEMO_USERS = {
  agent: { email: "agent@roadarmor.com", password: "demo123", name: "Alex Morgan", role: "agent" },
  admin: { email: "admin@roadarmor.com", password: "admin123", name: "Jordan Lee", role: "admin" },
};

const OMEGA_CLASS_GUIDE = {
  A: { label: "Class A", description: "Lowest repair frequency / cost exposure", multiplier: 0.75 },
  B: { label: "Class B", description: "Below-average exposure", multiplier: 0.9 },
  C: { label: "Class C", description: "Average exposure", multiplier: 1.0 },
  D: { label: "Class D", description: "Elevated exposure", multiplier: 1.2 },
  E: { label: "Class E", description: "High exposure", multiplier: 1.45 },
};

const ZIP_CLIMATE = {
  "48304": { zone: "Cold / Snow", region: "Bloomfield Hills, MI", riskBoost: 1.12 },
  "33101": { zone: "Hot / Humid", region: "Miami, FL", riskBoost: 1.08 },
  "85001": { zone: "Hot / Dry", region: "Phoenix, AZ", riskBoost: 1.05 },
  "98101": { zone: "Mild / Wet", region: "Seattle, WA", riskBoost: 1.03 },
  "75201": { zone: "Hot / Variable", region: "Dallas, TX", riskBoost: 1.06 },
  "10001": { zone: "Cold / Urban", region: "New York, NY", riskBoost: 1.1 },
};

const REPAIR_LIBRARY = [
  { id: "water_pump", name: "Water Pump", avgCost: 680, typicalMileage: 90000, baseRisk: "HIGH" },
  { id: "alternator", name: "Alternator", avgCost: 520, typicalMileage: 110000, baseRisk: "HIGH" },
  { id: "turbo", name: "Turbocharger", avgCost: 2650, typicalMileage: 115000, baseRisk: "MODERATE" },
  { id: "ac_compressor", name: "A/C Compressor", avgCost: 890, typicalMileage: 100000, baseRisk: "MODERATE" },
  { id: "starter", name: "Starter", avgCost: 410, typicalMileage: 120000, baseRisk: "LOW" },
  { id: "wheel_bearings", name: "Wheel Bearings", avgCost: 380, typicalMileage: 105000, baseRisk: "LOW" },
  { id: "transmission", name: "Transmission Replacement", avgCost: 4600, typicalMileage: 150000, baseRisk: "HIGH" },
  { id: "engine", name: "Engine Replacement", avgCost: 7900, typicalMileage: 180000, baseRisk: "HIGH" },
  { id: "ac_system", name: "A/C System Replacement", avgCost: 1420, typicalMileage: 130000, baseRisk: "MODERATE" },
];

const VEHICLE_DB = {
  "2GNAXUEV3L6123456": {
    vin: "2GNAXUEV3L6123456",
    year: 2020,
    make: "Chevrolet",
    model: "Equinox",
    trim: "LT",
    engine: "1.5L Turbo I4",
    drivetrain: "FWD",
    transmission: "6-Speed Automatic",
    fuelType: "Gasoline",
    bodyStyle: "SUV / Crossover",
    inServiceDate: "March 2020",
    omegaClass: "D",
    imageHint: "equinox",
    defaultMileage: 112450,
    defaultZip: "48304",
    reliabilityGrade: "B-",
    confidence: "HIGH",
    topRepairs: ["water_pump", "alternator", "turbo", "ac_compressor", "starter", "wheel_bearings"],
    highCostRepairs: ["transmission", "engine", "turbo", "ac_system"],
    timeline: [
      { miles: 75000, label: "Routine Service", risk: "low", icon: "wrench" },
      { miles: 90000, label: "Water Pump", risk: "high", icon: "pump" },
      { miles: 110000, label: "Alternator", risk: "high", icon: "bolt" },
      { miles: 130000, label: "Turbo / A/C", risk: "moderate", icon: "turbo" },
      { miles: 150000, label: "Transmission", risk: "high", icon: "gear" },
    ],
  },
  "1HGCV1F30LA000001": {
    vin: "1HGCV1F30LA000001",
    year: 2020,
    make: "Honda",
    model: "Accord",
    trim: "Sport",
    engine: "1.5L Turbo I4",
    drivetrain: "FWD",
    transmission: "CVT",
    fuelType: "Gasoline",
    bodyStyle: "Sedan",
    inServiceDate: "June 2020",
    omegaClass: "B",
    imageHint: "accord",
    defaultMileage: 78400,
    defaultZip: "33101",
    reliabilityGrade: "A-",
    confidence: "HIGH",
    topRepairs: ["ac_compressor", "wheel_bearings", "starter", "alternator", "water_pump", "turbo"],
    highCostRepairs: ["transmission", "engine", "turbo", "ac_system"],
    timeline: [
      { miles: 60000, label: "Routine Service", risk: "low", icon: "wrench" },
      { miles: 90000, label: "A/C Compressor", risk: "moderate", icon: "ac" },
      { miles: 110000, label: "Wheel Bearings", risk: "low", icon: "wheel" },
      { miles: 130000, label: "Starter", risk: "moderate", icon: "bolt" },
      { miles: 160000, label: "Transmission", risk: "high", icon: "gear" },
    ],
  },
  "5YJ3E1EA1KF000002": {
    vin: "5YJ3E1EA1KF000002",
    year: 2019,
    make: "Tesla",
    model: "Model 3",
    trim: "Long Range",
    engine: "Dual Motor Electric",
    drivetrain: "AWD",
    transmission: "Single-Speed",
    fuelType: "Electric",
    bodyStyle: "Sedan",
    inServiceDate: "September 2019",
    omegaClass: "C",
    imageHint: "model3",
    defaultMileage: 68200,
    defaultZip: "98101",
    reliabilityGrade: "B+",
    confidence: "MODERATE",
    topRepairs: ["wheel_bearings", "ac_compressor", "starter", "alternator", "water_pump", "turbo"],
    highCostRepairs: ["engine", "transmission", "ac_system", "turbo"],
    timeline: [
      { miles: 50000, label: "Tire Rotation", risk: "low", icon: "wrench" },
      { miles: 80000, label: "Brake Service", risk: "low", icon: "wheel" },
      { miles: 100000, label: "A/C System", risk: "moderate", icon: "ac" },
      { miles: 120000, label: "Suspension", risk: "moderate", icon: "pump" },
      { miles: 150000, label: "Drive Unit", risk: "high", icon: "gear" },
    ],
  },
};

function decodeVinPartial(vin) {
  const clean = (vin || "").toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, "");
  if (VEHICLE_DB[clean]) return { ...VEHICLE_DB[clean] };

  // Lightweight demo decode from year digit / WMI patterns
  const yearMap = { L: 2020, K: 2019, M: 2021, N: 2022, P: 2023 };
  const yearChar = clean[9];
  const year = yearMap[yearChar] || 2018;
  return {
    vin: clean || "UNKNOWN",
    year,
    make: "Generic",
    model: "Vehicle",
    trim: "Base",
    engine: "2.0L I4",
    drivetrain: "FWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    bodyStyle: "Sedan",
    inServiceDate: `January ${year}`,
    omegaClass: "C",
    imageHint: "generic",
    defaultMileage: 95000,
    defaultZip: "75201",
    reliabilityGrade: "C+",
    confidence: "MODERATE",
    topRepairs: ["alternator", "water_pump", "ac_compressor", "starter", "wheel_bearings", "turbo"],
    highCostRepairs: ["transmission", "engine", "turbo", "ac_system"],
    timeline: [
      { miles: 75000, label: "Routine Service", risk: "low", icon: "wrench" },
      { miles: 90000, label: "Water Pump", risk: "moderate", icon: "pump" },
      { miles: 110000, label: "Alternator", risk: "high", icon: "bolt" },
      { miles: 130000, label: "A/C System", risk: "moderate", icon: "ac" },
      { miles: 150000, label: "Transmission", risk: "high", icon: "gear" },
    ],
  };
}

function computeRiskReport(input) {
  const vehicle = decodeVinPartial(input.vin);
  const mileage = Number(input.mileage) || vehicle.defaultMileage;
  const zip = input.zip || vehicle.defaultZip;
  const climate = ZIP_CLIMATE[zip] || { zone: "Temperate", region: "United States", riskBoost: 1.0 };
  const omega = OMEGA_CLASS_GUIDE[vehicle.omegaClass] || OMEGA_CLASS_GUIDE.C;

  const age = Math.max(1, 2026 - vehicle.year);
  const mileageScore = Math.min(38, Math.round((mileage / 150000) * 38));
  const ageScore = Math.min(20, Math.round(age * 2.6));
  const classScore = Math.round((omega.multiplier - 0.75) * 24);
  const climateScore = Math.max(4, Math.round((climate.riskBoost - 1) * 50));
  const modelScore = vehicle.omegaClass === "D" || vehicle.omegaClass === "E" ? 8 : 5;
  const otherScore = 5;

  // Weighted blend — calibrated so demo Equinox ≈ 74
  let riskScore = Math.round(
    mileageScore + ageScore + classScore + climateScore + modelScore + otherScore
  );
  riskScore = Math.max(18, Math.min(96, riskScore));

  const riskLevel = riskScore >= 70 ? "HIGH" : riskScore >= 45 ? "MODERATE" : "LOW";
  const exposure12 = Math.round(580 + riskScore * 13);
  const exposure24 = Math.round(exposure12 * 2.065);
  const worstCase = Math.round(exposure24 * 1.855);

  const driverTotal = mileageScore + ageScore + classScore + climateScore + modelScore + otherScore || 1;
  const drivers = [
    { name: "Mileage", pct: Math.round((mileageScore / driverTotal) * 100), color: "#e11d48" },
    { name: "Vehicle Age", pct: Math.round((ageScore / driverTotal) * 100), color: "#f97316" },
    { name: "Underwriter Class", pct: Math.round((classScore / driverTotal) * 100), color: "#f59e0b" },
    { name: "Climate", pct: Math.round((climateScore / driverTotal) * 100), color: "#eab308" },
    { name: "Manufacturer / Model", pct: Math.round((modelScore / driverTotal) * 100), color: "#84cc16" },
    { name: "Other Factors", pct: Math.round((otherScore / driverTotal) * 100), color: "#94a3b8" },
  ];

  const topRepairs = vehicle.topRepairs.map((id, i) => {
    const r = REPAIR_LIBRARY.find((x) => x.id === id);
    return {
      rank: i + 1,
      name: r.name,
      avgCost: Math.round(r.avgCost * omega.multiplier),
      typicalMileage: r.typicalMileage,
      risk: r.baseRisk,
    };
  });

  const highCost = vehicle.highCostRepairs.map((id) => {
    const r = REPAIR_LIBRARY.find((x) => x.id === id);
    return { name: r.name, cost: Math.round(r.avgCost * omega.multiplier) };
  });

  const reportId = `RRR-${Date.now().toString(36).toUpperCase()}`;
  const reviewDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return {
    reportId,
    reviewDate,
    vehicle: {
      ...vehicle,
      mileage,
      zip,
      climateZone: climate.zone,
      region: climate.region,
      displayName: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}${
        vehicle.engine.includes("Turbo") ? " " + vehicle.engine.split(" ")[0] + " Turbo" : ""
      }`.replace(/\s+/g, " ").trim(),
    },
    riskScore,
    riskLevel,
    reliabilityGrade: vehicle.reliabilityGrade,
    confidence: vehicle.confidence,
    omegaClass: omega,
    exposure12,
    exposure24,
    worstCase,
    drivers,
    topRepairs,
    highCost,
    timeline: vehicle.timeline,
    factorDetails: [
      {
        factor: "Mileage",
        impact: mileage > 100000 ? "High" : mileage > 70000 ? "Moderate" : "Low",
        detail: `${mileage.toLocaleString()} miles is ${
          mileage > 100000 ? "above" : "near"
        } average for this model year.`,
      },
      {
        factor: "Vehicle Age",
        impact: age >= 6 ? "High" : age >= 4 ? "Moderate" : "Low",
        detail: `${age}-year-old vehicle; wear components enter elevated failure windows.`,
      },
      {
        factor: "Underwriter Class",
        impact: ["D", "E"].includes(vehicle.omegaClass) ? "High" : "Moderate",
        detail: `Omega ${omega.label}: ${omega.description}.`,
      },
      {
        factor: "Climate",
        impact: climate.riskBoost > 1.08 ? "Moderate" : "Low",
        detail: `${climate.zone} conditions in ${climate.region} (${zip}).`,
      },
      {
        factor: "Manufacturer / Model",
        impact: "Moderate",
        detail: `${vehicle.make} ${vehicle.model} ${vehicle.trim} historical repair patterns applied.`,
      },
    ],
    crmSummary: {
      leadScore: riskScore,
      intent: "Protection plan inquiry recommended",
      nextAction: riskLevel === "HIGH" ? "Priority outreach within 24h" : "Standard nurture sequence",
      tags: [riskLevel, omega.label, climate.zone, vehicle.make],
    },
  };
}

function getDemoVins() {
  return Object.values(VEHICLE_DB).map((v) => ({
    vin: v.vin,
    label: `${v.year} ${v.make} ${v.model} ${v.trim}`,
    mileage: v.defaultMileage,
    zip: v.defaultZip,
  }));
}
