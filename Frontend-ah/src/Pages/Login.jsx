import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaTimes,
  FaKey,
} from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

import { useGoogleLogin } from "@react-oauth/google";

import "../Css/Login.css";

export default function Login() {
  const navigate = useNavigate();

  // =====================================================
  // ZUSTAND
  // =====================================================

  const loginUser = useAuthStore(
    (state) => state.loginUser
  );

  const loginWithGoogle = useAuthStore(
    (state) => state.loginWithGoogle
  );

  const forgotPassword = useAuthStore(
    (state) => state.forgotPassword
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  const authError = useAuthStore(
    (state) => state.authError
  );

  // =====================================================
  // LOGIN STATE
  // =====================================================

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] =
    useState("");

  // =====================================================
  // FORGOT PASSWORD STATE
  // =====================================================

  const [
    showForgotPassword,
    setShowForgotPassword,
  ] = useState(false);

  const [
    forgotEmail,
    setForgotEmail,
  ] = useState("");

  const [
    forgotLoading,
    setForgotLoading,
  ] = useState(false);

  const [
    forgotMessage,
    setForgotMessage,
  ] = useState("");

  const [
    forgotError,
    setForgotError,
  ] = useState("");

  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================================
  // NORMAL LOGIN
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg("");

    if (
      !formData.email ||
      !formData.password
    ) {
      setErrorMsg(
        "Please fill in both email and password fields."
      );

      return;
    }

    const result =
      await loginUser(
        formData.email,
        formData.password
      );

    if (result.success) {
      if (
        result.role === "admin"
      ) {
        navigate(
          "/admin/dashboard"
        );
      } else {
        navigate("/");
      }
    } else {
      setErrorMsg(
        result.error ||
          "Authentication failed."
      );
    }
  };

  // =====================================================
  // OPEN FORGOT PASSWORD
  // =====================================================

  const handleOpenForgotPassword = () => {
    setForgotEmail(
      formData.email || ""
    );

    setForgotMessage("");
    setForgotError("");

    setShowForgotPassword(true);
  };

  // =====================================================
  // CLOSE FORGOT PASSWORD
  // =====================================================

  const handleCloseForgotPassword = () => {
    if (forgotLoading) {
      return;
    }

    setShowForgotPassword(false);

    setForgotMessage("");
    setForgotError("");
  };

  // =====================================================
  // FORGOT PASSWORD
  // =====================================================

  const handleForgotPassword = async (
    e
  ) => {
    e.preventDefault();

    setForgotMessage("");
    setForgotError("");

    const email =
      forgotEmail
        .trim()
        .toLowerCase();

    if (!email) {
      setForgotError(
        "Please enter your email address."
      );

      return;
    }

    setForgotLoading(true);

    try {
      // Check store function
      if (
        typeof forgotPassword !==
        "function"
      ) {
        setForgotError(
          "Forgot password service is unavailable."
        );

        return;
      }

      const result =
        await forgotPassword(email);

      console.log(
        "Forgot password result:",
        result
      );

      if (result.success) {
        setForgotMessage(
          result.message ||
            "If an account exists with this email, a password reset link has been sent."
        );

        setForgotError("");
      } else {
        setForgotError(
          result.error ||
            "Unable to send password reset email."
        );

        setForgotMessage("");
      }
    } catch (error) {
      console.error(
        "Forgot Password Error:",
        error
      );

      setForgotError(
        "Something went wrong. Please try again."
      );

      setForgotMessage("");
    } finally {
      setForgotLoading(false);
    }
  };

  // =====================================================
  // GOOGLE LOGIN
  // =====================================================

  const handleGoogleLogin =
    useGoogleLogin({
      onSuccess:
        async (tokenResponse) => {
          try {
            console.log(
              "Google token received:",
              tokenResponse
            );

            setErrorMsg("");

            const result =
              await loginWithGoogle(
                tokenResponse.access_token
              );

            if (result.success) {
              console.log(
                "Google login successful."
              );

              if (
                result.role ===
                "admin"
              ) {
                navigate(
                  "/admin/dashboard"
                );
              } else {
                navigate("/");
              }
            } else {
              setErrorMsg(
                result.error ||
                  "Google login failed."
              );
            }
          } catch (error) {
            console.error(
              "Google Login Handler Error:",
              error
            );

            setErrorMsg(
              "Google authentication failed."
            );
          }
        },

      onError: (error) => {
        console.error(
          "Google OAuth Error:",
          error
        );

        setErrorMsg(
          "Google authentication popup failed. Please try again."
        );
      },
    });

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="login-viewport-wrapper">

      {/* Decorative Background */}

      <div className="bg-blur-circle circle-red"></div>

      <div className="bg-blur-circle circle-yellow"></div>


      {/* =================================================
          LOGIN CARD
      ================================================= */}

      <div className="login-glass-card">

        {/* Back Button */}

        <button
          type="button"
          className="back-home-trigger-btn"
          onClick={() =>
            navigate("/")
          }
        >
          <FaArrowLeft />
          Back to Home
        </button>


        {/* Header */}

        <div className="login-header-meta">

          <h2>
            Welcome{" "}

            <span className="highlight-red">
              Back
            </span>
          </h2>

          <p>
            Log in to continue your
            learning journey
          </p>

        </div>


        {/* Error */}

        {(errorMsg ||
          authError) && (
          <div className="login-error-banner-alert">
            {errorMsg ||
              authError}
          </div>
        )}


        {/* =================================================
            GOOGLE LOGIN
        ================================================= */}

        <button
          type="button"
          className="google-login-btn"
          onClick={() =>
            handleGoogleLogin()
          }
          disabled={isLoading}
        >

          <FcGoogle className="google-icon" />

          {isLoading
            ? "AUTHENTICATING..."
            : "Continue with Google"}

        </button>


        {/* Divider */}

        <div className="login-divider">

          <span>
            or log in with email
          </span>

        </div>


        {/* =================================================
            EMAIL LOGIN FORM
        ================================================= */}

        <form
          onSubmit={handleSubmit}
          className="login-core-form"
        >

          {/* Email */}

          <div className="input-group-field-box">

            <label>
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
                placeholder="name@example.com"
                required
              />

            </div>

          </div>


          {/* Password */}

          <div className="input-group-field-box">

            <div className="password-label-row">

              <label>
                Password
              </label>

              <span
                className="forgot-password-link"
                onClick={
                  handleOpenForgotPassword
                }
                style={{
                  cursor: "pointer",
                }}
              >
                Forgot?
              </span>

            </div>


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
                placeholder="Enter your password"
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
              >

                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

          </div>


          {/* Login */}

          <button
            type="submit"
            className="submit-login-form-btn"
            disabled={isLoading}
          >

            {isLoading
              ? "AUTHENTICATING..."
              : "LOG IN"}

          </button>

        </form>


        {/* Footer */}

        <div className="login-footer-alternate-redirect">

          <p>
            Don't have an account?{" "}

            <span
              onClick={() =>
                navigate(
                  "/register"
                )
              }
            >
              Register here
            </span>
          </p>

        </div>

      </div>


      {/* =====================================================
          FORGOT PASSWORD MODAL
      ===================================================== */}

      {showForgotPassword && (

        <div
          onClick={
            handleCloseForgotPassword
          }
          style={{
            position: "fixed",
            inset: 0,
            background:
              "rgba(0, 0, 0, 0.70)",
            display: "flex",
            alignItems: "center",
            justifyContent:
              "center",
            zIndex: 99999,
            padding: "20px",
          }}
        >

          <div
            onClick={(e) =>
              e.stopPropagation()
            }
            style={{
              width: "100%",
              maxWidth: "430px",
              background: "#ffffff",
              borderRadius: "16px",
              padding: "32px",
              position: "relative",
              boxShadow:
                "0 20px 60px rgba(0,0,0,0.35)",
              boxSizing: "border-box",
            }}
          >

            {/* Close */}

            <button
              type="button"
              onClick={
                handleCloseForgotPassword
              }
              disabled={
                forgotLoading
              }
              style={{
                position:
                  "absolute",
                right: "15px",
                top: "15px",
                width: "32px",
                height: "32px",
                border: "none",
                background:
                  "transparent",
                color: "#111111",
                cursor:
                  forgotLoading
                    ? "not-allowed"
                    : "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
              }}
            >
              <FaTimes />
            </button>


            {/* Icon */}

            <div
              style={{
                textAlign: "center",
                marginBottom:
                  "14px",
              }}
            >

              <FaKey
                style={{
                  fontSize: "40px",
                  color: "#706b7b",
                }}
              />

            </div>


            {/* Heading */}

            <h2
              style={{
                textAlign: "center",
                margin:
                  "0 0 10px 0",
                color: "#111111",
                fontSize: "25px",
                fontWeight: "700",
              }}
            >
              Forgot Password?
            </h2>


            {/* Description */}

            <p
              style={{
                textAlign: "center",
                color: "#666666",
                lineHeight: "1.5",
                margin:
                  "0 0 22px 0",
                fontSize: "16px",
              }}
            >
              Enter your registered
              email address and we
              will send you a password
              reset link.
            </p>


            {/* Success */}

            {forgotMessage && (

              <div
                style={{
                  background:
                    "#e8f7ee",
                  color:
                    "#167a3d",
                  padding:
                    "12px",
                  borderRadius:
                    "8px",
                  marginBottom:
                    "15px",
                  fontSize:
                    "14px",
                  textAlign:
                    "center",
                  lineHeight:
                    "1.5",
                }}
              >
                {forgotMessage}
              </div>

            )}


            {/* Error */}

            {forgotError && (

              <div
                style={{
                  background:
                    "#fdecec",
                  color:
                    "#c62828",
                  padding:
                    "12px",
                  borderRadius:
                    "8px",
                  marginBottom:
                    "15px",
                  fontSize:
                    "14px",
                  textAlign:
                    "center",
                  lineHeight:
                    "1.5",
                }}
              >
                {forgotError}
              </div>

            )}


            {/* =================================================
                FORGOT PASSWORD FORM
            ================================================= */}

            <form
              onSubmit={
                handleForgotPassword
              }
            >

              {/* EMAIL */}

              <div
                style={{
                  width: "100%",
                  marginBottom:
                    "18px",
                }}
              >

                <label
                  htmlFor="forgot-email"
                  style={{
                    display:
                      "block",
                    color:
                      "#333333",
                    fontSize:
                      "14px",
                    fontWeight:
                      "600",
                    marginBottom:
                      "8px",
                  }}
                >
                  Email Address
                </label>


                <div
                  style={{
                    position:
                      "relative",
                    width: "100%",
                  }}
                >

                  <FaEnvelope
                    style={{
                      position:
                        "absolute",
                      left: "14px",
                      top: "50%",
                      transform:
                        "translateY(-50%)",
                      color:
                        "#777777",
                      fontSize:
                        "15px",
                      zIndex: 2,
                    }}
                  />


                  <input
                    id="forgot-email"
                    name="forgotEmail"
                    type="email"
                    value={
                      forgotEmail
                    }
                    onChange={(e) =>
                      setForgotEmail(
                        e.target.value
                      )
                    }
                    placeholder="name@example.com"
                    autoComplete="email"
                    required
                    style={{
                      display:
                        "block",
                      width: "100%",
                      height: "48px",
                      boxSizing:
                        "border-box",
                      padding:
                        "0 14px 0 42px",
                      border:
                        "1px solid #d5d5d5",
                      borderRadius:
                        "8px",
                      outline:
                        "none",
                      background:
                        "#ffffff",
                      color:
                        "#222222",
                      fontSize:
                        "15px",
                      fontFamily:
                        "inherit",
                      opacity: 1,
                    }}
                  />

                </div>

              </div>


              {/* SEND RESET LINK */}

              <button
                type="submit"
                disabled={
                  forgotLoading
                }
                style={{
                  width: "100%",
                  height: "48px",
                  padding:
                    "0 15px",
                  border: "none",
                  borderRadius:
                    "8px",
                  background:
                    forgotLoading
                      ? "#d9d9d9"
                      : "#111111",
                  color:
                    forgotLoading
                      ? "#777777"
                      : "#ffffff",
                  cursor:
                    forgotLoading
                      ? "not-allowed"
                      : "pointer",
                  fontWeight:
                    "700",
                  fontSize:
                    "14px",
                  transition:
                    "0.2s ease",
                }}
              >

                {forgotLoading
                  ? "SENDING..."
                  : "SEND RESET LINK"}

              </button>

            </form>


            {/* Back To Login */}

            <div
              style={{
                textAlign:
                  "center",
                marginTop:
                  "18px",
              }}
            >

              <button
                type="button"
                onClick={
                  handleCloseForgotPassword
                }
                disabled={
                  forgotLoading
                }
                style={{
                  border: "none",
                  background:
                    "transparent",
                  color:
                    "#111111",
                  cursor:
                    forgotLoading
                      ? "not-allowed"
                      : "pointer",
                  fontWeight:
                    "600",
                  fontSize:
                    "14px",
                }}
              >
                Back to Login
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}