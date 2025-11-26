/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  password: string;
}

interface RegisterProps {
  onRegister?: (formData: RegisterFormData) => void;
  onGoogleRegister?: () => void;
  isLoading?: boolean;
  backendErrors: any;
}

const RegisterCnt: React.FC<RegisterProps> = ({
  onRegister,
  onGoogleRegister,
  isLoading = false,
  backendErrors,
}) => {
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof RegisterFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  useEffect(() => {
    if (backendErrors) {
      setErrors(backendErrors);
    }
  }, [backendErrors]);

  const validateForm = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = "First name must be at least 2 characters";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = "Last name must be at least 2 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password =
        "Password must contain uppercase, lowercase and number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm() && onRegister) {
      onRegister(formData);
    }
  };

  const handleGoogleRegister = () => {
    if (onGoogleRegister) {
      onGoogleRegister();
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-[#CBDCEB] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-[#1B3C53] mb-1">
              Create account
            </h1>
            <p className="text-sm text-[#456882]/70">
              Enter your details to get started
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-[#1B3C53] mb-1.5"
                >
                  First name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 bg-white border rounded-md focus:outline-none focus:ring-2 text-sm ${
                    errors.firstName
                      ? "border-red-500 focus:ring-red-500"
                      : "border-[#CBDCEB] focus:ring-[#456882] focus:border-transparent"
                  }`}
                  placeholder="John"
                />
                {errors.firstName && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-[#1B3C53] mb-1.5"
                >
                  Last name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 bg-white border rounded-md focus:outline-none focus:ring-2 text-sm ${
                    errors.lastName
                      ? "border-red-500 focus:ring-red-500"
                      : "border-[#CBDCEB] focus:ring-[#456882] focus:border-transparent"
                  }`}
                  placeholder="Doe"
                />
                {errors.lastName && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#1B3C53] mb-1.5"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 bg-white border rounded-md focus:outline-none focus:ring-2 text-sm ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-[#CBDCEB] focus:ring-[#456882] focus:border-transparent"
                }`}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-sm font-medium text-[#1B3C53] mb-1.5"
              >
                Phone
              </label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 bg-white border rounded-md focus:outline-none focus:ring-2 text-sm ${
                  errors.phoneNumber
                    ? "border-red-500 focus:ring-red-500"
                    : "border-[#CBDCEB] focus:ring-[#456882] focus:border-transparent"
                }`}
                placeholder="+1 (555) 000-0000"
              />
              {errors.phoneNumber && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.phoneNumber}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[#1B3C53] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 pr-10 bg-white border rounded-md focus:outline-none focus:ring-2 text-sm ${
                    errors.password
                      ? "border-red-500 focus:ring-red-500"
                      : "border-[#CBDCEB] focus:ring-[#456882] focus:border-transparent"
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#456882] hover:text-[#1B3C53]"
                >
                  {showPassword ? (
                    <FaEyeSlash size={16} />
                  ) : (
                    <FaEye size={16} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-[#1B3C53] text-white py-2.5 rounded-md font-medium text-sm hover:bg-[#456882] focus:outline-none focus:ring-2 focus:ring-[#1B3C53] focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  Creating...
                </span>
              ) : (
                "Create account"
              )}
            </button>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#CBDCEB]"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-[#456882]/70">Or</span>
              </div>
            </div>

            {/* Google Sign Up */}
            <button
              onClick={handleGoogleRegister}
              className="w-full flex items-center justify-center px-4 py-2.5 border border-[#CBDCEB] rounded-md text-sm font-medium text-[#1B3C53] bg-white hover:bg-[#CBDCEB]/20 transition-colors"
            >
              <FaGoogle className="mr-2" size={16} />
              Continue with Google
            </button>
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-[#456882]/70 mt-6">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="text-[#1B3C53] font-medium hover:underline"
            >
              Sign in
            </NavLink>
          </p>
        </div>

        {/* Terms */}
        <p className="text-center text-xs text-[#456882]/60 mt-4 px-4">
          By signing up, you agree to our{" "}
          <a href="/terms" className="underline hover:text-[#456882]">
            Terms
          </a>{" "}
          and{" "}
          <a href="/privacy" className="underline hover:text-[#456882]">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegisterCnt;
