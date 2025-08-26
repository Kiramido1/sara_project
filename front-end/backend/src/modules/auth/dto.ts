import { z } from 'zod';

// Custom error messages
const errorMessages = {
  firstName: {
    required: 'First name is required',
    min: 'First name must be at least 2 characters',
    max: 'First name cannot exceed 50 characters'
  },
  lastName: {
    required: 'Last name is required',
    min: 'Last name must be at least 2 characters',
    max: 'Last name cannot exceed 50 characters'
  },
  email: {
    required: 'Email is required',
    invalid: 'Please enter a valid email address'
  },
  phone: {
    required: 'Phone number is required',
    invalid: 'Please enter a valid phone number (8-15 digits with optional + prefix)'
  },
  password: {
    required: 'Password is required',
    min: 'Password must be at least 8 characters',
    max: 'Password cannot exceed 128 characters',
    strong: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
  },
  confirmPassword: {
    required: 'Please confirm your password',
    mismatch: 'Passwords do not match'
  },
  acceptTerms: {
    required: 'You must accept the terms and conditions to continue'
  }
};

// Password strength validation
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;

// Register DTO with enhanced validation
export const RegisterDto = z.object({
  firstName: z.string()
    .min(2, errorMessages.firstName.min)
    .max(50, errorMessages.firstName.max)
    .trim()
    .refine(val => /^[a-zA-Z\u0600-\u06FF\s]+$/.test(val), 'First name can only contain letters and spaces'),
  
  lastName: z.string()
    .min(2, errorMessages.lastName.min)
    .max(50, errorMessages.lastName.max)
    .trim()
    .refine(val => /^[a-zA-Z\u0600-\u06FF\s]+$/.test(val), 'Last name can only contain letters and spaces'),
  
  email: z.string()
    .email(errorMessages.email.invalid)
    .toLowerCase()
    .trim()
    .max(255, 'Email is too long'),
  
  phone: z.string()
    .trim()
    .regex(/^\+?\d{8,15}$/, errorMessages.phone.invalid)
    .refine(val => val.length >= 8 && val.length <= 15, 'Phone number must be 8-15 digits'),
  
  password: z.string()
    .min(8, errorMessages.password.min)
    .max(128, errorMessages.password.max)
    .regex(passwordRegex, errorMessages.password.strong)
    .refine(val => !val.includes(' '), 'Password cannot contain spaces'),
  
  confirmPassword: z.string(),
  
  acceptTerms: z.boolean()
    .refine(val => val === true, errorMessages.acceptTerms.required)
})
.refine((data) => data.password === data.confirmPassword, {
  message: errorMessages.confirmPassword.mismatch,
  path: ["confirmPassword"],
})
.refine((data) => {
  // Prevent common weak passwords
  const weakPasswords = ['password', '123456', 'qwerty', 'admin', 'user'];
  return !weakPasswords.includes(data.password.toLowerCase());
}, {
  message: 'This password is too common. Please choose a stronger password',
  path: ["password"],
});

// Login DTO with enhanced validation
export const LoginDto = z.object({
  email: z.string()
    .email(errorMessages.email.invalid)
    .toLowerCase()
    .trim()
    .max(255, 'Email is too long'),
  
  password: z.string()
    .min(1, 'Password is required')
    .max(128, 'Password is too long')
});

// Password reset request DTO
export const PasswordResetRequestDto = z.object({
  email: z.string()
    .email(errorMessages.email.invalid)
    .toLowerCase()
    .trim()
});

// Password reset DTO
export const PasswordResetDto = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: z.string()
    .min(8, errorMessages.password.min)
    .max(128, errorMessages.password.max)
    .regex(passwordRegex, errorMessages.password.strong)
    .refine(val => !val.includes(' '), 'Password cannot contain spaces'),
  confirmPassword: z.string()
})
.refine((data) => data.password === data.confirmPassword, {
  message: errorMessages.confirmPassword.mismatch,
  path: ["confirmPassword"],
});

// Profile update DTO
export const ProfileUpdateDto = z.object({
  firstName: z.string()
    .min(2, errorMessages.firstName.min)
    .max(50, errorMessages.firstName.max)
    .trim()
    .optional(),
  
  lastName: z.string()
    .min(2, errorMessages.lastName.min)
    .max(50, errorMessages.lastName.max)
    .trim()
    .optional(),
  
  phone: z.string()
    .trim()
    .regex(/^\+?\d{8,15}$/, errorMessages.phone.invalid)
    .optional(),
});

// Change password DTO
export const ChangePasswordDto = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string()
    .min(8, errorMessages.password.min)
    .max(128, errorMessages.password.max)
    .regex(passwordRegex, errorMessages.password.strong)
    .refine(val => !val.includes(' '), 'Password cannot contain spaces'),
  confirmNewPassword: z.string()
})
.refine((data) => data.newPassword === data.confirmNewPassword, {
  message: errorMessages.confirmPassword.mismatch,
  path: ["confirmNewPassword"],
})
.refine((data) => data.currentPassword !== data.newPassword, {
  message: 'New password must be different from current password',
  path: ["newPassword"],
});

// Export inferred types
export type RegisterDtoType = z.infer<typeof RegisterDto>;
export type LoginDtoType = z.infer<typeof LoginDto>;
export type PasswordResetRequestDtoType = z.infer<typeof PasswordResetRequestDto>;
export type PasswordResetDtoType = z.infer<typeof PasswordResetDto>;
export type ProfileUpdateDtoType = z.infer<typeof ProfileUpdateDto>;
export type ChangePasswordDtoType = z.infer<typeof ChangePasswordDto>;
