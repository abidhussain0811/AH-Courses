import React, {
  useState,
} from "react";

import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";

import { useAuthStore } from "../Store/useAuthStore";

import "../Css/Login.css";

export default function ResetPassword() {

  const navigate =
    useNavigate();

  const [
    searchParams,
  ] = useSearchParams();

  // =====================================================
  // GET TOKEN FROM URL
  // =====================================================

  const token =
    searchParams.get("token");


  // =====================================================
  // ZUSTAND
  // =====================================================

  const resetPassword =
    useAuthStore(
      (state) =>
        state.resetPassword
    );

  const isLoading =
    useAuthStore(
      (state) =>
        state.isLoading
    );


  // =====================================================
  // FORM STATE
  // =====================================================

  const [
    password,
    setPassword,
  ] = useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");


  // =====================================================
  // SHOW/HIDE PASSWORD
  // =====================================================

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);


  // =====================================================
  // MESSAGE STATE
  // =====================================================

  const [
    errorMsg,
    setErrorMsg,
  ] = useState("");

  const [
    successMsg,
    setSuccessMsg,
  ] = useState("");


  // =====================================================
  // PASSWORD VALIDATION
  // =====================================================

  const passwordIsStrong =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password);


  // =====================================================
  // SUBMIT RESET PASSWORD
  // =====================================================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setErrorMsg("");
      setSuccessMsg("");


      // -------------------------------------------------
      // TOKEN CHECK
      // -------------------------------------------------

      if (!token) {

        setErrorMsg(
          "Password reset token is missing or invalid."
        );

        return;
      }


      // -------------------------------------------------
      // PASSWORD CHECK
      // -------------------------------------------------

      if (!passwordIsStrong) {

        setErrorMsg(
          "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character."
        );

        return;
      }


      // -------------------------------------------------
      // CONFIRM PASSWORD
      // -------------------------------------------------

      if (
        password !==
        confirmPassword
      ) {

        setErrorMsg(
          "Passwords do not match."
        );

        return;
      }


      // -------------------------------------------------
      // CHECK STORE FUNCTION
      // -------------------------------------------------

      if (
        typeof resetPassword !==
        "function"
      ) {

        setErrorMsg(
          "Password reset service is unavailable."
        );

        return;
      }


      console.log(
        "Reset password token:",
        token
      );


      // -------------------------------------------------
      // CALL BACKEND
      // -------------------------------------------------

      const result =
        await resetPassword(
          token,
          password
        );


      console.log(
        "Reset password result:",
        result
      );


      // -------------------------------------------------
      // SUCCESS
      // -------------------------------------------------

      if (result.success) {

        setSuccessMsg(
          result.message ||
            "Password reset successfully."
        );

        setPassword("");
        setConfirmPassword("");


        // Redirect after 3 seconds

        setTimeout(() => {

          navigate("/login");

        }, 3000);

      }

      // -------------------------------------------------
      // ERROR
      // -------------------------------------------------

      else {

        setErrorMsg(
          result.error ||
            "Password reset failed."
        );
      }
    };


  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="login-viewport-wrapper">

      {/* Background */}

      <div className="bg-blur-circle circle-red"></div>

      <div className="bg-blur-circle circle-yellow"></div>


      {/* =================================================
          RESET PASSWORD CARD
      ================================================= */}

      <div className="login-glass-card">


        {/* =================================================
            BACK TO LOGIN
        ================================================= */}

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


        {/* =================================================
            HEADER
        ================================================= */}

        <div className="login-header-meta">

          <h2>

            Reset{" "}

            <span className="highlight-red">
              Password
            </span>

          </h2>


          <p>

            Create a new password for
            your AH-Courses account.

          </p>

        </div>


        {/* =================================================
            ERROR MESSAGE
        ================================================= */}

        {errorMsg && (

          <div
            className="login-error-banner-alert"
            style={{
              marginBottom:
                "20px",
            }}
          >

            {errorMsg}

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

              color:
                "#22c55e",

              padding:
                "18px",

              borderRadius:
                "10px",

              marginBottom:
                "20px",

              textAlign:
                "center",

              lineHeight:
                "1.6",
            }}
          >

            <FaCheckCircle
              style={{
                fontSize:
                  "30px",

                marginBottom:
                  "8px",
              }}
            />

            <div
              style={{
                fontWeight:
                  "600",

                fontSize:
                  "15px",
              }}
            >

              {successMsg}

            </div>


            <div
              style={{
                color:
                  "#cbd5e1",

                fontSize:
                  "12px",

                marginTop:
                  "5px",
              }}
            >

              Redirecting to login...

            </div>

          </div>

        )}


        {/* =================================================
            RESET FORM
        ================================================= */}

        <form
          onSubmit={handleSubmit}
          className="login-core-form"
        >


          {/* =================================================
              NEW PASSWORD
          ================================================= */}

          <div className="input-group-field-box">

            <label>
              New Password
            </label>


            <div className="input-control-icon-wrapper">

              <FaLock
                className="input-prefix-icon"
              />


              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }

                value={
                  password
                }

                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }

                placeholder="Enter new password"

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
              >

                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

          </div>


          {/* =================================================
              CONFIRM PASSWORD
          ================================================= */}

          <div className="input-group-field-box">

            <label>
              Confirm Password
            </label>


            <div className="input-control-icon-wrapper">

              <FaLock
                className="input-prefix-icon"
              />


              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }

                value={
                  confirmPassword
                }

                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }

                placeholder="Confirm new password"

                autoComplete="new-password"

                required
              />


              <button
                type="button"
                className="password-toggle-suffix-trigger"

                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >

                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

          </div>


          {/* =================================================
              PASSWORD REQUIREMENTS
          ================================================= */}

          <div
            style={{
              marginTop:
                "5px",

              marginBottom:
                "18px",

              fontSize:
                "11px",

              lineHeight:
                "1.7",

              color:
                passwordIsStrong
                  ? "#22c55e"
                  : "#9ca3af",
            }}
          >

            Password must contain:

            <br />

            ✓ 8+ characters

            <br />

            ✓ Uppercase letter

            <br />

            ✓ Lowercase letter

            <br />

            ✓ Number

            <br />

            ✓ Special character

          </div>


          {/* =================================================
              RESET BUTTON
          ================================================= */}

          <button
            type="submit"
            className="submit-login-form-btn"

            disabled={
              isLoading ||
              !!successMsg
            }
          >

            {isLoading
              ? "RESETTING..."
              : "RESET PASSWORD"}

          </button>

        </form>

      </div>

    </div>
  );
}