export const validatePositiveNumber = (value: string, fieldName: string): number => {
  const num = parseFloat(value);
  
  if (isNaN(num)) {
    throw new Error(`${fieldName} must be a valid number`);
  }
  
  if (num <= 0) {
    throw new Error(`${fieldName} must be greater than 0`);
  }
  
  return num;
};

export const validateRange = (
  value: number,
  min: number,
  max: number,
  fieldName: string
): void => {
  if (value < min || value > max) {
    throw new Error(`${fieldName} must be between ${min} and ${max}`);
  }
};

export const validateInteger = (value: string, fieldName: string): number => {
  const num = parseInt(value);
  
  if (isNaN(num) || !Number.isInteger(num)) {
    throw new Error(`${fieldName} must be a valid integer`);
  }
  
  return num;
};

export const formatNumber = (value: number, decimals: number = 2): string => {
  return value.toFixed(decimals);
};

export const safeCalculate = <T>(
  calculation: () => T,
  errorMessage: string = "Calculation error"
): T | null => {
  try {
    return calculation();
  } catch (error) {
    console.error(`${errorMessage}:`, error);
    return null;
  }
};
