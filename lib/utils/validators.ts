/**
 * Validation utilities for forms and user input
 * Handles email, phone, GST, pincode, and other Indian-specific validations
 */

/**
 * Validation result type
 */
export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates email address format
 * @param email - Email address to validate
 * @returns Validation result with error message if invalid
 * @example validateEmail("user@example.com") // { isValid: true }
 */
export function validateEmail(email: string): ValidationResult {
  if (!email || email.trim() === '') {
    return { isValid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }

  return { isValid: true };
}

/**
 * Validates Indian mobile phone number (10 digits, starting with 6-9)
 * @param phone - Phone number to validate
 * @returns Validation result with error message if invalid
 * @example validatePhoneNumber("9876543210") // { isValid: true }
 */
export function validatePhoneNumber(phone: string): ValidationResult {
  if (!phone || phone.trim() === '') {
    return { isValid: false, error: 'Phone number is required' };
  }

  const cleaned = phone.replace(/\D/g, '');

  // Check if it's 10 digits
  if (cleaned.length === 10) {
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      return {
        isValid: false,
        error: 'Phone number must start with 6, 7, 8, or 9'
      };
    }
    return { isValid: true };
  }

  // Check if it's 12 digits with country code
  if (cleaned.length === 12) {
    if (!/^91[6-9]\d{9}$/.test(cleaned)) {
      return {
        isValid: false,
        error: 'Invalid phone number with country code'
      };
    }
    return { isValid: true };
  }

  return {
    isValid: false,
    error: 'Phone number must be 10 digits'
  };
}

/**
 * Validates Indian GST number format (15 characters)
 * Format: 2 digits (state code) + 10 alphanumeric (PAN) + 1 alpha + 1 digit + 1 alpha + 1 digit
 * @param gst - GST number to validate
 * @returns Validation result with error message if invalid
 * @example validateGST("27AAPFU0939F1ZV") // { isValid: true }
 */
export function validateGST(gst: string): ValidationResult {
  if (!gst || gst.trim() === '') {
    return { isValid: false, error: 'GST number is required' };
  }

  const cleaned = gst.replace(/\s/g, '').toUpperCase();

  if (cleaned.length !== 15) {
    return {
      isValid: false,
      error: 'GST number must be 15 characters'
    };
  }

  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

  if (!gstRegex.test(cleaned)) {
    return { isValid: false, error: 'Invalid GST number format' };
  }

  return { isValid: true };
}

/**
 * Validates Indian PAN (Permanent Account Number) format
 * Format: 5 letters + 4 digits + 1 letter (e.g., ABCDE1234F)
 * @param pan - PAN to validate
 * @returns Validation result with error message if invalid
 * @example validatePAN("ABCDE1234F") // { isValid: true }
 */
export function validatePAN(pan: string): ValidationResult {
  if (!pan || pan.trim() === '') {
    return { isValid: false, error: 'PAN is required' };
  }

  const cleaned = pan.replace(/\s/g, '').toUpperCase();

  if (cleaned.length !== 10) {
    return { isValid: false, error: 'PAN must be 10 characters' };
  }

  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  if (!panRegex.test(cleaned)) {
    return { isValid: false, error: 'Invalid PAN format' };
  }

  return { isValid: true };
}

/**
 * Validates Indian pincode (6 digits)
 * @param pincode - Pincode to validate
 * @returns Validation result with error message if invalid
 * @example validatePincode("400001") // { isValid: true }
 */
export function validatePincode(pincode: string): ValidationResult {
  if (!pincode || pincode.trim() === '') {
    return { isValid: false, error: 'Pincode is required' };
  }

  const cleaned = pincode.replace(/\s/g, '');

  if (!/^\d{6}$/.test(cleaned)) {
    return { isValid: false, error: 'Pincode must be 6 digits' };
  }

  return { isValid: true };
}

/**
 * Validates that a number is positive
 * @param value - Number to validate
 * @param fieldName - Name of the field for error message
 * @returns Validation result with error message if invalid
 * @example validatePositiveNumber(100, "Weight") // { isValid: true }
 */
export function validatePositiveNumber(
  value: number,
  fieldName: string = 'Value'
): ValidationResult {
  if (value === null || value === undefined || isNaN(value)) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (value <= 0) {
    return {
      isValid: false,
      error: `${fieldName} must be greater than zero`
    };
  }

  return { isValid: true };
}

/**
 * Validates that a number is within a range
 * @param value - Number to validate
 * @param min - Minimum value (inclusive)
 * @param max - Maximum value (inclusive)
 * @param fieldName - Name of the field for error message
 * @returns Validation result with error message if invalid
 * @example validateRange(50, 1, 100, "Weight") // { isValid: true }
 */
export function validateRange(
  value: number,
  min: number,
  max: number,
  fieldName: string = 'Value'
): ValidationResult {
  if (value === null || value === undefined || isNaN(value)) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (value < min || value > max) {
    return {
      isValid: false,
      error: `${fieldName} must be between ${min} and ${max}`
    };
  }

  return { isValid: true };
}

/**
 * Validates that a string is not empty
 * @param value - String to validate
 * @param fieldName - Name of the field for error message
 * @returns Validation result with error message if invalid
 * @example validateRequired("John Doe", "Name") // { isValid: true }
 */
export function validateRequired(
  value: string,
  fieldName: string = 'Field'
): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, error: `${fieldName} is required` };
  }

  return { isValid: true };
}

/**
 * Validates minimum string length
 * @param value - String to validate
 * @param minLength - Minimum required length
 * @param fieldName - Name of the field for error message
 * @returns Validation result with error message if invalid
 * @example validateMinLength("Hello", 3, "Message") // { isValid: true }
 */
export function validateMinLength(
  value: string,
  minLength: number,
  fieldName: string = 'Field'
): ValidationResult {
  if (!value) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (value.length < minLength) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${minLength} characters`
    };
  }

  return { isValid: true };
}

/**
 * Validates vehicle registration number (Indian format)
 * Format: 2 letters (state) + 2 digits (district) + 1-2 letters + 4 digits
 * Example: MH12AB1234
 * @param vehicleNumber - Vehicle number to validate
 * @returns Validation result with error message if invalid
 * @example validateVehicleNumber("MH12AB1234") // { isValid: true }
 */
export function validateVehicleNumber(vehicleNumber: string): ValidationResult {
  if (!vehicleNumber || vehicleNumber.trim() === '') {
    return { isValid: false, error: 'Vehicle number is required' };
  }

  const cleaned = vehicleNumber.replace(/[\s-]/g, '').toUpperCase();

  const vehicleRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;

  if (!vehicleRegex.test(cleaned)) {
    return {
      isValid: false,
      error: 'Invalid vehicle number format (e.g., MH12AB1234)'
    };
  }

  return { isValid: true };
}
