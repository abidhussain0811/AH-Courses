const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    // =====================================================
    // BASIC USER INFORMATION
    // =====================================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    // =====================================================
    // ROLE
    // =====================================================

    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    // =====================================================
    // EMAIL VERIFICATION
    // =====================================================

    isVerified: {
      type: Boolean,
      default: false,
    },

    verificationToken: {
      type: String,
      default: undefined,
    },

    verificationTokenExpires: {
      type: Date,
      default: undefined,
    },

    // =====================================================
    // FORGOT PASSWORD
    // =====================================================

    resetPasswordToken: {
      type: String,
      default: undefined,
    },

    resetPasswordTokenExpires: {
      type: Date,
      default: undefined,
    },

    // =====================================================
    // AUTH PROVIDER
    // =====================================================

    // local = normal registration
    // google = Google authentication

    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "User",
  UserSchema
);