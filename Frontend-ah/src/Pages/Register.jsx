import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import { useAuthStore } from "../store/useAuthStore";

import "../Css/Register.css";

export default function Register() {
  const navigate = useNavigate();

  // =====================================================
  // ZUSTAND AUTH STORE
  // =====================================================

  const signupUser = useAuthStore(
    (state) => state.signupUser
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  const authError = useAuthStore(
    (state) => state.authError
  );

  // =====================================================
  // LOCAL STATES
  // =====================================================

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    agreeToTerms: false,
  });

  const [errorMsg, setErrorMsg] = useState("");

  const [successMsg, setSuccessMsg] =
    useState("");

  // =====================================================
  // PASSWORD VALIDATION
  // =====================================================

  const passwordRules = {
    length:
      formData.password.length >= 8,

    uppercase:
      /[A-Z]/.test(
        formData.password
      ),

    lowercase:
      /[a-z]/.test(
        formData.password
      ),

    number:
      /[0-9]/.test(
        formData.password
      ),

    special:
      /[^A-Za-z0-9]/.test(
        formData.password
      ),
  };

  const isStrongPassword =
    passwordRules.length &&
    passwordRules.uppercase &&
    passwordRules.lowercase &&
    passwordRules.number &&
    passwordRules.special;

  // =====================================================
  // EMAIL VALIDATION
  // =====================================================

  const isValidComEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.com$/i.test(
      email.trim()
    );
  };

  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((prev) => ({
      ...prev,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));

    // Clear messages when user starts editing
    if (errorMsg) {
      setErrorMsg("");
    }

    if (successMsg) {
      setSuccessMsg("");
    }
  };

  // =====================================================
  // SUBMIT REGISTRATION
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    const {
      fullName,
      email,
      phone,
      password,
      agreeToTerms,
    } = formData;

    // ---------------------------------------------------
    // REQUIRED FIELDS
    // ---------------------------------------------------

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password
    ) {
      setErrorMsg(
        "Please fill in all required fields."
      );
      return;
    }

    // ---------------------------------------------------
    // NAME VALIDATION
    // ---------------------------------------------------

    if (fullName.trim().length < 3) {
      setErrorMsg(
        "Full name must contain at least 3 characters."
      );
      return;
    }

    // ---------------------------------------------------
    // .COM EMAIL VALIDATION
    // ---------------------------------------------------

    if (!isValidComEmail(email)) {
      setErrorMsg(
        "Only .com email addresses are allowed. Example: name@gmail.com"
      );
      return;
    }

    // ---------------------------------------------------
    // PHONE VALIDATION
    // ---------------------------------------------------

    const cleanPhone =
      phone.replace(/\s+/g, "");

    if (
      !/^[0-9+\-()]{10,15}$/.test(
        cleanPhone
      )
    ) {
      setErrorMsg(
        "Please enter a valid phone number."
      );
      return;
    }

    // ---------------------------------------------------
    // STRONG PASSWORD VALIDATION
    // ---------------------------------------------------

    if (!isStrongPassword) {
      setErrorMsg(
        "Please create a strong password that meets all the requirements."
      );
      return;
    }

    // ---------------------------------------------------
    // TERMS
    // ---------------------------------------------------

    if (!agreeToTerms) {
      setErrorMsg(
        "You must accept the Terms of Service and Privacy Policy."
      );
      return;
    }

    // ---------------------------------------------------
    // SEND TO BACKEND
    // ---------------------------------------------------

    const result =
      await signupUser(
        fullName.trim(),
        email.trim().toLowerCase(),
        password,
        cleanPhone
      );

    // ---------------------------------------------------
    // SUCCESS
    // ---------------------------------------------------

    if (result.success) {
      setSuccessMsg(
        result.message ||
          "Registration successful! Please check your email and verify your account."
      );

      // Clear form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        agreeToTerms: false,
      });

      /*
        IMPORTANT:
        Yahan navigate("/login") nahi kar rahe.

        Student ko pehle email verify karna hai.
      */
    } else {
      setErrorMsg(
        result.error ||
          "Registration failed. Please try again."
      );
    }
  };

  // =====================================================
  // PASSWORD REQUIREMENT COMPONENT
  // =====================================================

  const PasswordRequirement = ({
    valid,
    children,
  }) => {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "7px",
          fontSize: "11px",
          marginTop: "4px",
          color: valid
            ? "#22c55e"
            : "#9ca3af",
        }}
      >
        {valid ? (
          <FaCheckCircle />
        ) : (
          <FaTimesCircle />
        )}

        <span>{children}</span>
      </div>
    );
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="register-viewport-wrapper">

      {/* Background Decorative Blurs */}
      <div className="bg-blur-circle circle-red"></div>

      <div className="bg-blur-circle circle-yellow"></div>

      <div className="register-glass-card">

        {/* Back Home */}
        <button
          className="back-home-trigger-btn"
          onClick={() =>
            navigate("/")
          }
          type="button"
        >
          <FaArrowLeft /> Back to Home
        </button>

        {/* Header */}
        <div className="register-header-meta">

          <h2>
            Create{" "}
            <span className="highlight-red">
              Account
            </span>
          </h2>

          <p>
            Join thousands of learners across
            Pakistan today
          </p>

        </div>

        {/* =================================================
            ERROR MESSAGE
        ================================================= */}

        {(errorMsg || authError) && (
          <div className="register-error-banner-alert">
            {errorMsg || authError}
          </div>
        )}

        {/* =================================================
            SUCCESS MESSAGE
        ================================================= */}

        {successMsg && (
          <div
            style={{
              background:
                "rgba(34, 197, 94, 0.12)",
              border:
                "1px solid rgba(34, 197, 94, 0.35)",
              color: "#22c55e",
              padding: "14px",
              borderRadius: "8px",
              marginBottom: "18px",
              fontSize: "13px",
              lineHeight: "1.6",
            }}
          >
            <strong>
              Registration successful!
            </strong>

            <br />

            {successMsg}

            <br />

            <span
              style={{
                color: "#cbd5e1",
                fontSize: "12px",
              }}
            >
              Please check your inbox and
              click the verification link
              before logging in.
            </span>

            <button
              type="button"
              onClick={() =>
                navigate("/login")
              }
              style={{
                display: "block",
                marginTop: "12px",
                padding: "9px 15px",
                border: "none",
                borderRadius: "6px",
                background: "#ff2d20",
                color: "#fff",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              GO TO LOGIN
            </button>
          </div>
        )}

        {/* =================================================
            REGISTRATION FORM
        ================================================= */}

        <form
          onSubmit={handleSubmit}
          className="register-core-form"
        >

          {/* =================================================
              FULL NAME
          ================================================= */}

          <div className="input-group-field-box">

            <label
              className={
                formData.fullName
                  ? "label-active"
                  : ""
              }
            >
              Full Name
            </label>

            <div className="input-control-icon-wrapper">

              <FaUser className="input-prefix-icon" />

              <input
                type="text"
                name="fullName"
                value={
                  formData.fullName
                }
                onChange={
                  handleChange
                }
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />

            </div>

          </div>

          {/* =================================================
              EMAIL
          ================================================= */}

          <div className="input-group-field-box">

            <label
              className={
                formData.email
                  ? "label-active"
                  : ""
              }
            >
              Email Address
            </label>

            <div className="input-control-icon-wrapper">

              <FaEnvelope className="input-prefix-icon" />

              <input
                type="email"
                name="email"
                value={
                  formData.email
                }
                onChange={
                  handleChange
                }
                placeholder="e.g. name@gmail.com"
                autoComplete="email"
                required
              />

            </div>

            {/* .COM hint */}

            {formData.email &&
              !isValidComEmail(
                formData.email
              ) && (
                <small
                  style={{
                    color: "#ef4444",
                    display: "block",
                    marginTop: "6px",
                    fontSize: "11px",
                  }}
                >
                  Only .com emails are
                  allowed.
                </small>
              )}

            {formData.email &&
              isValidComEmail(
                formData.email
              ) && (
                <small
                  style={{
                    color: "#22c55e",
                    display: "block",
                    marginTop: "6px",
                    fontSize: "11px",
                  }}
                >
                  ✓ Valid .com email
                </small>
              )}

          </div>

          {/* =================================================
              PHONE
          ================================================= */}

          <div className="input-group-field-box">

            <label
              className={
                formData.phone
                  ? "label-active"
                  : ""
              }
            >
              Phone Number
            </label>

            <div className="input-control-icon-wrapper">

              <FaPhone className="input-prefix-icon" />

              <input
                type="tel"
                name="phone"
                value={
                  formData.phone
                }
                onChange={
                  handleChange
                }
                placeholder="e.g. 03001234567"
                autoComplete="tel"
                required
              />

            </div>

          </div>

          {/* =================================================
              PASSWORD
          ================================================= */}

          <div className="input-group-field-box">

            <label
              className={
                formData.password
                  ? "label-active"
                  : ""
              }
            >
              Password
            </label>

            <div className="input-control-icon-wrapper">

              <FaLock className="input-prefix-icon" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
                placeholder="Create a strong password"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle-suffix-trigger"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

            {/* =================================================
                PASSWORD REQUIREMENTS
            ================================================= */}

            {formData.password && (
              <div
                style={{
                  marginTop: "9px",
                  padding: "10px",
                  borderRadius: "7px",
                  background:
                    "rgba(255,255,255,0.03)",
                }}
              >

                <div
                  style={{
                    color: "#cbd5e1",
                    fontSize: "11px",
                    marginBottom: "5px",
                    fontWeight: "600",
                  }}
                >
                  Password requirements:
                </div>

                <PasswordRequirement
                  valid={
                    passwordRules.length
                  }
                >
                  At least 8 characters
                </PasswordRequirement>

                <PasswordRequirement
                  valid={
                    passwordRules.uppercase
                  }
                >
                  One uppercase letter
                  (A-Z)
                </PasswordRequirement>

                <PasswordRequirement
                  valid={
                    passwordRules.lowercase
                  }
                >
                  One lowercase letter
                  (a-z)
                </PasswordRequirement>

                <PasswordRequirement
                  valid={
                    passwordRules.number
                  }
                >
                  One number (0-9)
                </PasswordRequirement>

                <PasswordRequirement
                  valid={
                    passwordRules.special
                  }
                >
                  One special character
                  (!@#$%)
                </PasswordRequirement>

              </div>
            )}

          </div>

          {/* =================================================
              TERMS
          ================================================= */}

          <div className="terms-checkbox-layout">

            <label className="checkbox-container-custom">

              <input
                type="checkbox"
                name="agreeToTerms"
                checked={
                  formData.agreeToTerms
                }
                onChange={
                  handleChange
                }
              />

              <span className="checkmark-node"></span>

              <p className="terms-label-text">

                I agree to the{" "}

                <span>
                  Terms of Service
                </span>{" "}

                &{" "}

                <span>
                  Privacy Policy
                </span>

              </p>

            </label>

          </div>

          {/* =================================================
              REGISTER BUTTON
          ================================================= */}

          <button
            type="submit"
            className="submit-register-form-btn"
            disabled={isLoading}
            style={{
              opacity: isLoading
                ? 0.7
                : 1,
              cursor: isLoading
                ? "not-allowed"
                : "pointer",
            }}
          >
            {isLoading
              ? "CREATING ACCOUNT..."
              : "REGISTER NOW"}
          </button>

        </form>

        {/* =================================================
            LOGIN REDIRECT
        ================================================= */}

        <div className="register-footer-alternate-redirect">

          <p>
            Already have an account?{" "}

            <span
              onClick={() =>
                navigate("/login")
              }
            >
              Login here
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}