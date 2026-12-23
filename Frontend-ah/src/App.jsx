import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useEffect } from "react";

import { useAuthStore } from "./store/useAuthStore";

// ================= PUBLIC COMPONENTS =================

import UserNavbar from "./Component/UserNavbar";
import Footer from "./Component/Footer";
import PageTransition from "./Component/PageTransition";

// ================= PUBLIC PAGES =================

import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import About from "./Pages/About";
import Faqs from "./Pages/Faqs";
import Contact from "./Pages/Contact";
import AllCourses from "./Pages/AllCourses";
import PdfPage from "./Pages/PdfPage";

import EmailVerification from "./Pages/EmailVerification";

// ================= PASSWORD RESET PAGES =================

import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";

// ================= ADMIN COMPONENT =================

import AdminLayout from "./Component/AdminLayout";

// ================= ADMIN PAGES =================

import AdminDashboard from "./Pages/AdminDashboard";
import AdminCourseUpload from "./Pages/AdminCourseUpload";
import AdminPdfUpload from "./Pages/AdminPdfUpload";
import AdminToolsUpload from "./Pages/AdminToolsUpload";

// ================= GOOGLE =================

import {
  GoogleOAuthProvider,
} from "@react-oauth/google";


// =====================================================
// EMAIL VERIFICATION SUCCESS PAGE
// =====================================================

function EmailVerificationSuccess() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#080b13",
        padding: "40px 20px",
      }}
    >

      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#111521",
          border: "1px solid #252b3a",
          borderRadius: "18px",
          padding: "45px 30px",
          textAlign: "center",
          boxShadow:
            "0 20px 50px rgba(0,0,0,0.35)",
        }}
      >

        {/* SUCCESS ICON */}

        <div
          style={{
            width: "75px",
            height: "75px",
            borderRadius: "50%",
            background: "#22c55e",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "40px",
            fontWeight: "bold",
            margin: "0 auto 25px",
          }}
        >
          ✓
        </div>


        {/* TITLE */}

        <h2
          style={{
            color: "#ffffff",
            marginBottom: "15px",
            fontSize: "28px",
          }}
        >
          Email Verified Successfully!
        </h2>


        {/* MESSAGE */}

        <p
          style={{
            color: "#aeb6c7",
            fontSize: "16px",
            lineHeight: "1.6",
            marginBottom: "30px",
          }}
        >
          Your student account has been verified
          successfully.
          <br />
          You can now log in to AH-Courses.
        </p>


        {/* LOGIN BUTTON */}

        <button
          onClick={() => navigate("/login")}
          style={{
            border: "none",
            outline: "none",
            cursor: "pointer",
            background: "#ff3025",
            color: "#ffffff",
            padding: "13px 30px",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          GO TO LOGIN
        </button>

      </div>

    </div>
  );
}


// =====================================================
// APP CONTENT
// =====================================================

function AppContent() {

  const location = useLocation();

  // ===================================================
  // ZUSTAND AUTH INITIALIZATION
  // ===================================================

  const initializeAuth =
    useAuthStore(
      (state) => state.initializeAuth
    );


  useEffect(() => {

    if (
      typeof initializeAuth ===
      "function"
    ) {

      initializeAuth();

    }

  }, [initializeAuth]);


  // ===================================================
  // CHECK ADMIN ROUTE
  // ===================================================

  const isAdmin =
    location.pathname.startsWith(
      "/admin"
    );


  return (
    <>

      {/* =================================================
          PUBLIC NAVBAR
      ================================================= */}

      {!isAdmin && (
        <UserNavbar />
      )}


      {/* =================================================
          PAGE CONTENT
      ================================================= */}

      <PageTransition>

        {isAdmin ? (

          // =================================================
          // ADMIN WEBSITE
          // =================================================

          <AdminLayout>

            <Routes>

              {/* ADMIN DASHBOARD */}

              <Route
                path="/admin/dashboard"
                element={
                  <AdminDashboard />
                }
              />


              {/* ADMIN COURSES */}

              <Route
                path="/admin/courses"
                element={
                  <AdminCourseUpload />
                }
              />


              {/* ADMIN PDF */}

              <Route
                path="/admin/pdfs"
                element={
                  <AdminPdfUpload />
                }
              />


              {/* ADMIN TOOLS */}

              <Route
                path="/admin/tools"
                element={
                  <AdminToolsUpload />
                }
              />

            </Routes>

          </AdminLayout>

        ) : (

          // =================================================
          // PUBLIC / STUDENT WEBSITE
          // =================================================

          <main
            style={{
              width: "100%",
            }}
          >

            <Routes>

              {/* =================================================
                  HOME
              ================================================= */}

              <Route
                path="/"
                element={
                  <Home />
                }
              />


              <Route
                path="/home"
                element={
                  <Home />
                }
              />


              {/* =================================================
                  REGISTER
              ================================================= */}

              <Route
                path="/register"
                element={
                  <Register />
                }
              />


              {/* =================================================
                  LOGIN
              ================================================= */}

              <Route
                path="/login"
                element={
                  <Login />
                }
              />


              {/* =================================================
                  FORGOT PASSWORD
              ================================================= */}

              <Route
                path="/forgot-password"
                element={
                  <ForgotPassword />
                }
              />


              {/* =================================================
                  RESET PASSWORD
              ================================================= */}

              <Route
                path="/reset-password"
                element={
                  <ResetPassword />
                }
              />


              {/* =================================================
                  EMAIL VERIFICATION
              ================================================= */}

              <Route
                path="/verify-email"
                element={
                  <EmailVerification />
                }
              />


              {/* =================================================
                  EMAIL VERIFICATION SUCCESS
              ================================================= */}

              <Route
                path="/verify-email-success"
                element={
                  <EmailVerificationSuccess />
                }
              />


              {/* =================================================
                  ABOUT
              ================================================= */}

              <Route
                path="/about"
                element={
                  <About />
                }
              />


              {/* =================================================
                  FAQS
              ================================================= */}

              <Route
                path="/faqs"
                element={
                  <Faqs />
                }
              />


              {/* =================================================
                  CONTACT
              ================================================= */}

              <Route
                path="/contact"
                element={
                  <Contact />
                }
              />


              {/* =================================================
                  COURSES
              ================================================= */}

              <Route
                path="/courses"
                element={
                  <AllCourses />
                }
              />


              {/* =================================================
                  PDF
              ================================================= */}

              <Route
                path="/PdfPage"
                element={
                  <PdfPage />
                }
              />

            </Routes>

          </main>

        )}

      </PageTransition>


      {/* =================================================
          PUBLIC FOOTER
      ================================================= */}

      {!isAdmin && (
        <Footer />
      )}

    </>
  );
}


// =====================================================
// MAIN APP
// =====================================================

export default function App() {

  return (

    <GoogleOAuthProvider
      clientId="788658039121-bn3jgp24oqui5u35th0246ft5c9rm3cl.apps.googleusercontent.com"
    >

      <BrowserRouter>

        <AppContent />

      </BrowserRouter>

    </GoogleOAuthProvider>

  );
}