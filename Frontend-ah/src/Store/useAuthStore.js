import { create } from "zustand";

const API_URL = "http://localhost:5000/api/auth";

export const useAuthStore = create((set) => ({
  // =====================================================
  // INITIAL AUTH STATE
  // =====================================================

  user:
    JSON.parse(
      localStorage.getItem("ah_user_profile")
    ) || null,

  token:
    localStorage.getItem("ah_auth_token") || null,

  isAuthenticated:
    !!localStorage.getItem("ah_auth_token"),

  isLoading: false,

  authError: null,


  // =====================================================
  // STUDENT SIGNUP
  // =====================================================

  signupUser: async (
    name,
    email,
    password,
    phone = ""
  ) => {
    set({
      isLoading: true,
      authError: null,
    });

    try {
      const response = await fetch(
        `${API_URL}/signup`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
            phone,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Registration failed."
        );
      }

      set({
        isLoading: false,
        authError: null,
      });

      return {
        success: true,
        message: data.message,
      };
    } catch (error) {
      console.error(
        "Signup Error:",
        error
      );

      set({
        isLoading: false,
        authError: error.message,
      });

      return {
        success: false,
        error: error.message,
      };
    }
  },


  // =====================================================
  // VERIFY EMAIL
  // =====================================================

  verifyEmail: async (token) => {
    set({
      isLoading: true,
      authError: null,
    });

    try {
      const response = await fetch(
        `${API_URL}/verify-email?token=${encodeURIComponent(
          token
        )}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Email verification failed."
        );
      }

      set({
        isLoading: false,
        authError: null,
      });

      return {
        success: true,
        message: data.message,
      };
    } catch (error) {
      console.error(
        "Email Verification Error:",
        error
      );

      set({
        isLoading: false,
        authError: error.message,
      });

      return {
        success: false,
        error: error.message,
      };
    }
  },


  // =====================================================
  // FORGOT PASSWORD
  // =====================================================

  forgotPassword: async (email) => {
    set({
      isLoading: true,
      authError: null,
    });

    try {
      const cleanEmail =
        email.trim().toLowerCase();

      const response = await fetch(
        `${API_URL}/forgot-password`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: cleanEmail,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Unable to send password reset email."
        );
      }

      set({
        isLoading: false,
        authError: null,
      });

      return {
        success: true,

        message:
          data.message ||
          "Password reset link has been sent to your email.",
      };
    } catch (error) {
      console.error(
        "Forgot Password Error:",
        error
      );

      set({
        isLoading: false,
        authError: error.message,
      });

      return {
        success: false,
        error: error.message,
      };
    }
  },


  // =====================================================
  // RESET PASSWORD
  // =====================================================

  resetPassword: async (
    token,
    newPassword
  ) => {
    set({
      isLoading: true,
      authError: null,
    });

    try {
      // Token check
      if (!token) {
        throw new Error(
          "Password reset token is missing."
        );
      }

      // Password check
      if (!newPassword) {
        throw new Error(
          "Please enter a new password."
        );
      }

      console.log(
        "Sending password reset request..."
      );

      const response = await fetch(
        `${API_URL}/reset-password`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            token,
            password: newPassword,
          }),
        }
      );

      // Safely parse response
      let data = {};

      try {
        data = await response.json();
      } catch (jsonError) {
        console.error(
          "Invalid JSON response from server:",
          jsonError
        );
      }

      console.log(
        "Reset password server response:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Password reset failed."
        );
      }

      set({
        isLoading: false,
        authError: null,
      });

      return {
        success: true,

        message:
          data.message ||
          "Password reset successfully.",
      };
    } catch (error) {
      console.error(
        "Reset Password Error:",
        error
      );

      set({
        isLoading: false,
        authError: error.message,
      });

      return {
        success: false,
        error:
          error.message ||
          "Password reset failed.",
      };
    }
  },


  // =====================================================
  // NORMAL EMAIL/PASSWORD LOGIN
  // =====================================================

  loginUser: async (
    email,
    password
  ) => {
    set({
      isLoading: true,
      authError: null,
    });

    try {
      const response = await fetch(
        `${API_URL}/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email:
              email.trim().toLowerCase(),

            password,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Authentication failed."
        );
      }

      if (
        !data.token ||
        !data.user
      ) {
        throw new Error(
          "Invalid server authentication response."
        );
      }

      // Save JWT
      localStorage.setItem(
        "ah_auth_token",
        data.token
      );

      // Save user profile
      localStorage.setItem(
        "ah_user_profile",
        JSON.stringify(data.user)
      );

      // Update Zustand
      set({
        token: data.token,

        user: data.user,

        isAuthenticated: true,

        isLoading: false,

        authError: null,
      });

      return {
        success: true,

        role:
          data.user.role,
      };
    } catch (error) {
      console.error(
        "Normal Login Error:",
        error
      );

      set({
        isLoading: false,

        authError:
          error.message,
      });

      return {
        success: false,

        error:
          error.message,
      };
    }
  },


  // =====================================================
  // GOOGLE LOGIN
  // =====================================================

  loginWithGoogle:
    async (
      googleAccessToken
    ) => {
      set({
        isLoading: true,
        authError: null,
      });

      try {
        console.log(
          "Sending Google access token to backend..."
        );

        const response =
          await fetch(
            `${API_URL}/google-login`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                token:
                  googleAccessToken,
              }),
            }
          );

        const data =
          await response.json();

        console.log(
          "Google backend response:",
          data
        );

        if (!response.ok) {
          throw new Error(
            data.error ||
              "Google authentication failed."
          );
        }

        if (
          !data.token ||
          !data.user
        ) {
          throw new Error(
            "Backend did not return token or user information."
          );
        }

        // Save JWT
        localStorage.setItem(
          "ah_auth_token",
          data.token
        );

        // Save user
        localStorage.setItem(
          "ah_user_profile",
          JSON.stringify(
            data.user
          )
        );

        // Update Zustand
        set({
          token: data.token,

          user: data.user,

          isAuthenticated: true,

          isLoading: false,

          authError: null,
        });

        console.log(
          "Google authentication successful."
        );

        return {
          success: true,

          role:
            data.user.role,
        };
      } catch (error) {
        console.error(
          "Google Login Error:",
          error
        );

        set({
          isLoading: false,

          authError:
            error.message,
        });

        return {
          success: false,

          error:
            error.message,
        };
      }
    },


  // =====================================================
  // LOGOUT
  // =====================================================

  logoutUser: () => {
    localStorage.removeItem(
      "ah_auth_token"
    );

    localStorage.removeItem(
      "ah_user_profile"
    );

    set({
      user: null,

      token: null,

      isAuthenticated: false,

      isLoading: false,

      authError: null,
    });
  },


  // =====================================================
  // RESTORE AUTH STATE
  // =====================================================

  initializeAuth: () => {
    try {
      const profile =
        localStorage.getItem(
          "ah_user_profile"
        );

      const token =
        localStorage.getItem(
          "ah_auth_token"
        );

      if (
        profile &&
        token &&
        profile !== "undefined" &&
        profile !== "null"
      ) {
        const parsedUser =
          JSON.parse(profile);

        set({
          user: parsedUser,

          token: token,

          isAuthenticated: true,

          authError: null,
        });

        return true;
      }

      set({
        user: null,

        token: null,

        isAuthenticated: false,

        authError: null,
      });

      return false;
    } catch (error) {
      console.error(
        "Failed to restore authentication:",
        error
      );

      localStorage.removeItem(
        "ah_auth_token"
      );

      localStorage.removeItem(
        "ah_user_profile"
      );

      set({
        user: null,

        token: null,

        isAuthenticated: false,

        authError: null,
      });

      return false;
    }
  },
}));