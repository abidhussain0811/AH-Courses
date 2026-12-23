import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";

import { useAuthStore } from "../Store/useAuthStore";

import "../Css/Login.css";

export default function ForgotPassword() {

  const navigate = useNavigate();

  const forgotPassword =
    useAuthStore(
      (state) =>
        state.forgotPassword
    );

  const isLoading =
    useAuthStore(
      (state) =>
        state.isLoading
    );

  const [email, setEmail] =
    useState("");

  const [errorMsg, setErrorMsg] =
    useState("");

  const [successMsg, setSuccessMsg] =
    useState("");

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setErrorMsg("");
      setSuccessMsg("");

      if (!email.trim()) {

        setErrorMsg(
          "Please enter your email address."
        );

        return;
      }

      const result =
        await forgotPassword(
          email
        );

      if (result.success) {

        setSuccessMsg(
          result.message ||
            "If an account exists with this email, a password reset link has been sent."
        );

      } else {

        setErrorMsg(
          result.error ||
            "Unable to send password reset email."
        );
      }
    };


  return (
    <div className="login-viewport-wrapper">

      <div className="bg-blur-circle circle-red"></div>

      <div className="bg-blur-circle circle-yellow"></div>

      <div className="login-glass-card">

        <button
          className="back-home-trigger-btn"
          type="button"
          onClick={() =>
            navigate("/login")
          }
        >
          <FaArrowLeft />
          Back to Login
        </button>


        <div className="login-header-meta">

          <h2>
            Forgot{" "}
            <span className="highlight-red">
              Password?
            </span>
          </h2>

          <p>
            Enter your email and we'll send
            you a password reset link.
          </p>

        </div>


        {errorMsg && (
          <div className="login-error-banner-alert">
            {errorMsg}
          </div>
        )}


        {successMsg && (
          <div
            style={{
              background:
                "rgba(34, 197, 94, 0.12)",

              border:
                "1px solid rgba(34, 197, 94, 0.35)",

              color:
                "#22c55e",

              padding:
                "14px",

              borderRadius:
                "8px",

              marginBottom:
                "18px",

              fontSize:
                "13px",

              lineHeight:
                "1.6",
            }}
          >
            <strong>
              Check your email
            </strong>

            <br />

            {successMsg}

            <br />

            <span
              style={{
                color:
                  "#cbd5e1",
                fontSize:
                  "12px",
              }}
            >
              The reset link will expire
              in 30 minutes.
            </span>
          </div>
        )}


        <form
          onSubmit={handleSubmit}
          className="login-core-form"
        >

          <div className="input-group-field-box">

            <label>
              Email Address
            </label>

            <div className="input-control-icon-wrapper">

              <FaEnvelope
                className="input-prefix-icon"
              />

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                placeholder="name@example.com"
                required
              />

            </div>

          </div>


          <button
            type="submit"
            className="submit-login-form-btn"
            disabled={isLoading}
          >
            {isLoading
              ? "SENDING..."
              : "SEND RESET LINK"}
          </button>

        </form>


        <div className="login-footer-alternate-redirect">

          <p>
            Remember your password?{" "}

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