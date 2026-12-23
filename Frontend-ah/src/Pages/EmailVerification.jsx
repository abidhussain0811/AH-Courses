import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle, FaSpinner } from "react-icons/fa";

export default function EmailVerification() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setStatus("error");
        setMessage("Invalid verification link.");
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/auth/verify-email?token=${encodeURIComponent(
            token
          )}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || "Email verification failed."
          );
        }

        setStatus("success");
        setMessage(
          data.message || "Your email has been verified successfully."
        );
      } catch (error) {
        console.error("Email verification error:", error);

        setStatus("error");
        setMessage(error.message);
      }
    };

    verifyEmail();
  }, [searchParams]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#080b14",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#111522",
          borderRadius: "16px",
          padding: "45px 30px",
          textAlign: "center",
          boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {status === "verifying" && (
          <>
            <FaSpinner
              size={55}
              style={{
                color: "#ff2d20",
                animation: "spin 1s linear infinite",
              }}
            />

            <h2
              style={{
                color: "#fff",
                marginTop: "25px",
              }}
            >
              Verifying Your Email
            </h2>

            <p
              style={{
                color: "#a0aec0",
                marginTop: "10px",
              }}
            >
              Please wait while we verify your email address...
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <FaCheckCircle
              size={65}
              color="#22c55e"
            />

            <h2
              style={{
                color: "#fff",
                marginTop: "20px",
              }}
            >
              Email Verified Successfully!
            </h2>

            <p
              style={{
                color: "#a0aec0",
                marginTop: "12px",
                lineHeight: "1.6",
              }}
            >
              {message}
            </p>

            <button
              onClick={() => navigate("/login")}
              style={{
                marginTop: "25px",
                padding: "13px 28px",
                border: "none",
                borderRadius: "8px",
                background: "#ff2d20",
                color: "#fff",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              GO TO LOGIN
            </button>
          </>
        )}

        {status === "error" && (
          <>
            <FaTimesCircle
              size={65}
              color="#ef4444"
            />

            <h2
              style={{
                color: "#fff",
                marginTop: "20px",
              }}
            >
              Verification Failed
            </h2>

            <p
              style={{
                color: "#a0aec0",
                marginTop: "12px",
                lineHeight: "1.6",
              }}
            >
              {message}
            </p>

            <button
              onClick={() => navigate("/login")}
              style={{
                marginTop: "25px",
                padding: "13px 28px",
                border: "none",
                borderRadius: "8px",
                background: "#ff2d20",
                color: "#fff",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              GO TO LOGIN
            </button>
          </>
        )}
      </div>

      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}