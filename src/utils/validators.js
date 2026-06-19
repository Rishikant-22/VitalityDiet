// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation
export const validatePassword = (password, minLength = 8) => {
  return password.length >= minLength;
};

// Full name validation
export const validateFullName = (name, minLength = 2, maxLength = 50) => {
  const trimmed = name.trim();
  return trimmed.length >= minLength && trimmed.length <= maxLength;
};

// Confirm passwords match
export const passwordsMatch = (password, confirmPassword) => {
  return password === confirmPassword;
};

// Strong password check (optional enhancement)
export const isStrongPassword = (password) => {
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return strongRegex.test(password);
};

// Form data sanitization
export const sanitizeInput = (input) => {
  return input.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
};

// Combine all signup validations
export const validateSignupForm = (formData) => {
  const errors = {};

  if (!validateFullName(formData.fullName)) {
    errors.fullName = 'Full name must be between 2-50 characters';
  }

  if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!validatePassword(formData.password)) {
    errors.password = 'Password must be at least 8 characters';
  }

  if (!passwordsMatch(formData.password, formData.confirmPassword)) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};

// Combine all signin validations
export const validateSigninForm = (formData) => {
  const errors = {};

  if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  }

  return errors;
};

export default {
  validateEmail,
  validatePassword,
  validateFullName,
  passwordsMatch,
  isStrongPassword,
  sanitizeInput,
  validateSignupForm,
  validateSigninForm,
};
