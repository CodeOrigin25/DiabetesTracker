// src/utils/parseHealthMetrics.ts
export interface HealthMetrics {
  bloodSugar?: string;
  hbA1c?: string;
  bloodPressure?: string;
  weight?: string;
  bmi?: string;
  cholesterol?: string;
  [key: string]: string | undefined; // fallback for any extra fields
}

export function parseHealthMetrics(text: string): HealthMetrics {
  const metrics: HealthMetrics = {};

  // Blood sugar / glucose
  const sugarMatch = text.match(/(?:glucose|blood sugar)[^\d]*(\d+\.?\d*)/i);
  if (sugarMatch) metrics.bloodSugar = sugarMatch[1] + " mg/dL";

  // HbA1c
  const hba1cMatch = text.match(/HbA1c[^\d]*(\d+\.?\d*)/i);
  if (hba1cMatch) metrics.hbA1c = hba1cMatch[1] + " %";

  // Blood pressure
  const bpMatch = text.match(/(\d{2,3})\s*\/\s*(\d{2,3})/);
  if (bpMatch) metrics.bloodPressure = `${bpMatch[1]}/${bpMatch[2]} mmHg`;

  // Weight
  const weightMatch = text.match(/weight[^\d]*(\d+\.?\d*)/i);
  if (weightMatch) metrics.weight = weightMatch[1] + " kg";

  // BMI
  const bmiMatch = text.match(/BMI[^\d]*(\d+\.?\d*)/i);
  if (bmiMatch) metrics.bmi = bmiMatch[1];

  // Cholesterol
  const cholMatch = text.match(/cholesterol[^\d]*(\d+\.?\d*)/i);
  if (cholMatch) metrics.cholesterol = cholMatch[1] + " mg/dL";

  return metrics;
}
