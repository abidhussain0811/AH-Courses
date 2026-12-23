const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const fs = require("fs");

require("dotenv").config();

const Content = require("./models/Content");
const User = require("./models/User");

const app = express();

const PORT = process.env.PORT || 5000;

const FRONTEND_URL =
  process.env.FRONTEND_URL ||
  "http://localhost:5173";


// =====================================================
// ENVIRONMENT CHECK
// =====================================================

console.log("=================================");
console.log("ENVIRONMENT CHECK");
console.log("=================================");

console.log("PORT:", PORT);

console.log(
  "EMAIL_USER:",
  process.env.EMAIL_USER || "NOT SET"
);

const cleanedEmailAppPassword =
  process.env.EMAIL_APP_PASSWORD
    ? process.env.EMAIL_APP_PASSWORD.replace(/\s/g, "")
    : "";

console.log(
  "EMAIL_APP_PASSWORD EXISTS:",
  !!cleanedEmailAppPassword
);

console.log(
  "EMAIL_APP_PASSWORD LENGTH:",
  cleanedEmailAppPassword.length
);

console.log(
  "FRONTEND_URL:",
  FRONTEND_URL
);

console.log("=================================");


// =====================================================
// MIDDLEWARE
// =====================================================

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      
      FRONTEND_URL,
    ],
    credentials: true,
  })
);

app.use(
  express.json({
    limit: "50mb",
  })
);

app.use(
  express.urlencoded({
    limit: "50mb",
    extended: true,
  })
);


// =====================================================
// UPLOADS
// =====================================================

if (!fs.existsSync("./uploads")) {
  fs.mkdirSync("./uploads");
}

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);


// =====================================================
// ADMIN ACCOUNT SEEDER
// =====================================================

const seedAdminAccount = async () => {
  try {
    console.log(
      "Running admin account configuration..."
    );

    const targetEmail =
      "abidrahi05@gmail.com";

    const existingUser =
      await User.findOne({
        email: targetEmail,
      });

    const salt =
      await bcrypt.genSalt(10);

    const hashedAdminPassword =
      await bcrypt.hash(
        "admin811",
        salt
      );

    if (!existingUser) {
      const rootAdmin =
        new User({
          name: "Abid Hussain",

          email: targetEmail,

          password:
            hashedAdminPassword,

          role: "admin",

          isVerified: true,

          authProvider: "local",
        });

      await rootAdmin.save();

      console.log(
        "Admin account created successfully."
      );
    } else {
      existingUser.password =
        hashedAdminPassword;

      existingUser.role =
        "admin";

      existingUser.isVerified =
        true;

      existingUser.authProvider =
        "local";

      await existingUser.save();

      console.log(
        "Admin account synchronized successfully."
      );
    }
  } catch (error) {
    console.error(
      "Admin seed error:",
      error
    );
  }
};


// =====================================================
// MONGODB CONNECTION
// =====================================================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(
      "MongoDB connected successfully!"
    );

    seedAdminAccount();
  })
  .catch((error) => {
    console.error(
      "MongoDB connection failed:",
      error
    );
  });


// =====================================================
// MULTER
// =====================================================

const storage =
  multer.diskStorage({
    destination: (
      req,
      file,
      cb
    ) => {
      cb(
        null,
        "uploads/"
      );
    },

    filename: (
      req,
      file,
      cb
    ) => {
      cb(
        null,
        Date.now() +
          path.extname(
            file.originalname
          )
      );
    },
  });

const upload =
  multer({
    storage,
  });


// =====================================================
// EMAIL VALIDATION
// =====================================================

const isComEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.com$/i.test(
    email
  );
};


// =====================================================
// STRONG PASSWORD VALIDATION
// =====================================================

const isStrongPassword = (
  password
) => {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
};


// =====================================================
// EMAIL TRANSPORTER
// =====================================================

const emailTransporter =
  nodemailer.createTransport({
    service: "gmail",

    auth: {
      user:
        process.env.EMAIL_USER,

      pass:
        cleanedEmailAppPassword,
    },
  });


// =====================================================
// VERIFY EMAIL SMTP
// =====================================================

emailTransporter.verify(
  (error) => {
    if (error) {
      console.error(
        "================================="
      );

      console.error(
        "❌ GMAIL SMTP CONFIGURATION ERROR"
      );

      console.error(
        "================================="
      );

      console.error(
        "Message:",
        error.message
      );

      console.error(
        "Code:",
        error.code
      );

      console.error(
        "Command:",
        error.command
      );

      console.error(
        "================================="
      );
    } else {
      console.log(
        "================================="
      );

      console.log(
        "✅ GMAIL SMTP IS READY"
      );

      console.log(
        "================================="
      );
    }
  }
);


// =====================================================
// SEND VERIFICATION EMAIL
// =====================================================

const sendVerificationEmail =
  async (
    email,
    name,
    rawToken
  ) => {

    const verificationUrl =
      `${FRONTEND_URL}/verify-email?token=${encodeURIComponent(
        rawToken
      )}`;

    const mailOptions = {
      from:
        `AH-Courses <${process.env.EMAIL_USER}>`,

      to:
        email,

      subject:
        "Verify your AH-Courses account",

      html: `
        <div style="
          font-family: Arial, sans-serif;
          max-width: 600px;
          margin: auto;
          padding: 30px;
          background: #f5f5f5;
        ">

          <div style="
            background: #111827;
            padding: 30px;
            border-radius: 12px;
            color: white;
          ">

            <h2>
              Welcome to AH-Courses, ${name}!
            </h2>

            <p style="
              color: #d1d5db;
              line-height: 1.6;
            ">
              Thank you for registering with
              AH-Courses.
              Please verify your email address
              to activate your student account.
            </p>

            <a
              href="${verificationUrl}"
              style="
                display: inline-block;
                padding: 13px 22px;
                background: #ff2d20;
                color: white;
                text-decoration: none;
                border-radius: 7px;
                font-weight: bold;
                margin: 15px 0;
              "
            >
              VERIFY MY EMAIL
            </a>

            <p style="
              font-size: 13px;
              color: #9ca3af;
            ">
              This verification link expires
              in 24 hours.
            </p>

          </div>
        </div>
      `,
    };

    return await emailTransporter.sendMail(
      mailOptions
    );
  };


// =====================================================
// SEND PASSWORD RESET EMAIL
// =====================================================

const sendPasswordResetEmail =
  async (
    email,
    name,
    rawToken
  ) => {

    const resetUrl =
      `${FRONTEND_URL}/reset-password?token=${encodeURIComponent(
        rawToken
      )}`;

    console.log(
      "Preparing password reset email..."
    );

    console.log(
      "Recipient:",
      email
    );

    const mailOptions = {
      from:
        `AH-Courses <${process.env.EMAIL_USER}>`,

      to:
        email,

      subject:
        "Reset your AH-Courses password",

      html: `
        <div style="
          font-family: Arial, sans-serif;
          max-width: 600px;
          margin: auto;
          padding: 30px;
          background: #f5f5f5;
        ">

          <div style="
            background: #111827;
            padding: 30px;
            border-radius: 12px;
            color: white;
          ">

            <h2>
              Password Reset Request
            </h2>

            <p style="
              color: #d1d5db;
              line-height: 1.6;
            ">
              Hello ${name},
            </p>

            <p style="
              color: #d1d5db;
              line-height: 1.6;
            ">
              We received a request to reset
              your AH-Courses account password.
            </p>

            <a
              href="${resetUrl}"
              style="
                display: inline-block;
                padding: 13px 22px;
                background: #ff2d20;
                color: white;
                text-decoration: none;
                border-radius: 7px;
                font-weight: bold;
                margin: 15px 0;
              "
            >
              RESET MY PASSWORD
            </a>

            <p style="
              font-size: 13px;
              color: #9ca3af;
              line-height: 1.5;
            ">
              This password reset link will
              expire in 30 minutes.
            </p>

            <p style="
              font-size: 13px;
              color: #9ca3af;
            ">
              If you did not request a password
              reset, you can safely ignore this email.
            </p>

          </div>
        </div>
      `,
    };

    return await emailTransporter.sendMail(
      mailOptions
    );
  };


// =====================================================
// SIGNUP
// =====================================================

app.post(
  "/api/auth/signup",
  async (req, res) => {

    try {

      const {
        name,
        email,
        phone,
        password,
      } = req.body;

      if (
        !name ||
        !email ||
        !phone ||
        !password
      ) {
        return res.status(400).json({
          error:
            "Name, email, phone and password are required.",
        });
      }

      const cleanName =
        name.trim();

      const normalizedEmail =
        email
          .toLowerCase()
          .trim();

      const cleanPhone =
        phone.trim();

      if (
        cleanName.length < 2
      ) {
        return res.status(400).json({
          error:
            "Please enter a valid full name.",
        });
      }

      if (
        !isComEmail(
          normalizedEmail
        )
      ) {
        return res.status(400).json({
          error:
            "Only .com email addresses are allowed.",
        });
      }

      if (
        !isStrongPassword(
          password
        )
      ) {
        return res.status(400).json({
          error:
            "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.",
        });
      }

      const existingUser =
        await User.findOne({
          email:
            normalizedEmail,
        });

      if (existingUser) {

        if (
          existingUser.role === "student" &&
          existingUser.isVerified !== true
        ) {
          return res.status(400).json({
            error:
              "This email is already registered but not verified. Please check your email for the verification link.",
          });
        }

        return res.status(400).json({
          error:
            "Email is already registered.",
        });
      }

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      const rawVerificationToken =
        crypto
          .randomBytes(32)
          .toString("hex");

      const hashedVerificationToken =
        crypto
          .createHash("sha256")
          .update(
            rawVerificationToken
          )
          .digest("hex");

      const verificationExpiry =
        new Date(
          Date.now() +
            24 *
              60 *
              60 *
              1000
        );

      const user =
        new User({
          name:
            cleanName,

          email:
            normalizedEmail,

          phone:
            cleanPhone,

          password:
            hashedPassword,

          image:
            "",

          role:
            "student",

          isVerified:
            false,

          verificationToken:
            hashedVerificationToken,

          verificationTokenExpires:
            verificationExpiry,

          authProvider:
            "local",
        });

      await user.save();

      try {

        await sendVerificationEmail(
          normalizedEmail,
          cleanName,
          rawVerificationToken
        );

      } catch (emailError) {

        console.error(
          "Verification email could not be sent:",
          emailError.message
        );

        await User.findByIdAndDelete(
          user._id
        );

        return res.status(500).json({
          error:
            "Registration could not be completed because the verification email could not be sent. Please try again later.",
        });
      }

      return res.status(201).json({
        success: true,

        message:
          "Registration successful! Please check your email and verify your account before logging in.",
      });

    } catch (error) {

      console.error(
        "Signup Error:",
        error
      );

      return res.status(500).json({
        error:
          "Server error during registration.",
      });
    }
  }
);


// =====================================================
// VERIFY EMAIL
// =====================================================

app.get("/api/auth/verify-email", async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({ error: "Verification token is missing." });
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      verificationToken: hashedToken,
      verificationTokenExpires: { $gt: new Date() },
    });

    if (!user) {
      return res.status(400).json({ error: "Verification link is invalid or expired." });
    }

    // Token delete nahi karna, warna doosri request fail hoti hai
    if (!user.isVerified) {
      user.isVerified = true;
      await user.save();
    }

    return res.status(200).json({
      success: true,
      message: "Email verified successfully. You can now log in.",
    });
  } catch (error) {
    console.error("Email Verification Error:", error);
    return res.status(500).json({ error: "Server error during email verification." });
  }
});


// =====================================================
// NORMAL LOGIN
// =====================================================

app.post(
  "/api/auth/login",
  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      if (
        !email ||
        !password
      ) {
        return res.status(400).json({
          error:
            "Email and password are required.",
        });
      }

      const normalizedEmail =
        email
          .toLowerCase()
          .trim();

      const user =
        await User.findOne({
          email:
            normalizedEmail,
        });

      if (!user) {
        return res.status(400).json({
          error:
            "Invalid Email or Password.",
        });
      }

      // =================================================
      // GOOGLE ACCOUNT
      // =================================================

      if (
        user.authProvider === "google"
      ) {
        return res.status(400).json({
          error:
            "This account uses Google Login. Please continue with Google.",
        });
      }

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res.status(400).json({
          error:
            "Invalid Email or Password.",
        });
      }

      // =================================================
      // STUDENT VERIFICATION
      // =================================================

      if (
        user.role === "student" &&
        user.isVerified !== true
      ) {
        return res.status(403).json({
          error:
            "Please verify your email before logging in. Check your inbox for the verification email.",
        });
      }

      const token =
        jwt.sign(
          {
            id:
              user._id,

            role:
              user.role,
          },

          process.env.JWT_SECRET,

          {
            expiresIn:
              "7d",
          }
        );

      return res.status(200).json({
        success: true,

        token,

        user: {
          id:
            user._id,

          name:
            user.name,

          email:
            user.email,

          phone:
            user.phone || "",

          role:
            user.role,

          image:
            user.isVerified
              ? user.image || ""
              : "",
        },
      });

    } catch (error) {

      console.error(
        "Normal Login Error:",
        error
      );

      return res.status(500).json({
        error:
          "Server error during authentication.",
      });
    }
  }
);


// =====================================================
// GOOGLE LOGIN
// =====================================================

app.post(
  "/api/auth/google-login",
  async (req, res) => {

    try {

      const { token } =
        req.body;

      if (!token) {
        return res.status(400).json({
          error:
            "Google access token is missing.",
        });
      }

      const googleProfileResponse =
        await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            method: "GET",

            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      if (
        !googleProfileResponse.ok
      ) {

        return res.status(401).json({
          error:
            "Google token verification failed.",
        });
      }

      const googleUser =
        await googleProfileResponse.json();

      if (
        !googleUser ||
        !googleUser.email
      ) {
        return res.status(400).json({
          error:
            "Google account information could not be retrieved.",
        });
      }

      const normalizedEmail =
        googleUser.email
          .toLowerCase()
          .trim();

      if (
        !isComEmail(
          normalizedEmail
        )
      ) {
        return res.status(400).json({
          error:
            "Only .com Google email accounts are allowed.",
        });
      }

      let user =
        await User.findOne({
          email:
            normalizedEmail,
        });

      // =================================================
      // NEW GOOGLE USER
      // =================================================

      if (!user) {

        const randomPassword =
          crypto
            .randomBytes(32)
            .toString("hex");

        const generatedPassword =
          await bcrypt.hash(
            randomPassword,
            10
          );

        user =
          new User({
            name:
              googleUser.name ||
              "Google Learner",

            email:
              normalizedEmail,

            password:
              generatedPassword,

            image:
              googleUser.picture ||
              "",

            role:
              "student",

            isVerified:
              true,

            authProvider:
              "google",
          });

        await user.save();

      } else {

        // =================================================
        // GOOGLE USER
        // =================================================

        if (
          googleUser.name
        ) {
          user.name =
            googleUser.name;
        }

        if (
          googleUser.picture
        ) {
          user.image =
            googleUser.picture;
        }

        user.isVerified =
          true;

        user.authProvider =
          "google";

        await user.save();
      }

      const appSessionToken =
        jwt.sign(
          {
            id:
              user._id,

            role:
              user.role,
          },

          process.env.JWT_SECRET,

          {
            expiresIn:
              "7d",
          }
        );

      return res.status(200).json({
        success: true,

        token:
          appSessionToken,

        user: {
          id:
            user._id,

          name:
            user.name,

          email:
            user.email,

          phone:
            user.phone || "",

          role:
            user.role,

          image:
            user.image ||
            googleUser.picture ||
            "",
        },
      });

    } catch (error) {

      console.error(
        "Google Login Error:",
        error
      );

      return res.status(500).json({
        error:
          "Server error during Google authentication.",
      });
    }
  }
);


// =====================================================
// FORGOT PASSWORD
// =====================================================

app.post(
  "/api/auth/forgot-password",
  async (req, res) => {

    try {

      const { email } =
        req.body;

      if (!email) {
        return res.status(400).json({
          error:
            "Email address is required.",
        });
      }

      const normalizedEmail =
        email
          .toLowerCase()
          .trim();

      if (
        !isComEmail(
          normalizedEmail
        )
      ) {
        return res.status(400).json({
          error:
            "Only .com email addresses are allowed.",
        });
      }

      const user =
        await User.findOne({
          email:
            normalizedEmail,
        });

      // =================================================
      // IMPORTANT SECURITY RESPONSE
      // Don't reveal whether email exists
      // =================================================

      if (!user) {
        return res.status(200).json({
          success: true,

          message:
            "If an account exists with this email, a password reset link has been sent.",
        });
      }

      // =================================================
      // GOOGLE USER
      // =================================================

      if (
        user.authProvider === "google"
      ) {
        return res.status(200).json({
          success: true,

          googleAccount: true,

          message:
            "This account uses Google Login. Please continue with Google instead of resetting a password.",
        });
      }

      // =================================================
      // STUDENT MUST BE VERIFIED
      // =================================================

      if (
        user.role === "student" &&
        user.isVerified !== true
      ) {
        return res.status(403).json({
          error:
            "Please verify your email before requesting a password reset.",
        });
      }

      // =================================================
      // GENERATE RESET TOKEN
      // =================================================

      const rawResetToken =
        crypto
          .randomBytes(32)
          .toString("hex");

      const hashedResetToken =
        crypto
          .createHash("sha256")
          .update(
            rawResetToken
          )
          .digest("hex");

      // 30 MINUTES
      const resetExpiry =
        new Date(
          Date.now() +
            30 *
              60 *
              1000
        );

      user.resetPasswordToken =
        hashedResetToken;

      user.resetPasswordTokenExpires =
        resetExpiry;

      await user.save();

      // =================================================
      // SEND EMAIL
      // =================================================

      try {

        await sendPasswordResetEmail(
          user.email,
          user.name,
          rawResetToken
        );

      } catch (emailError) {

        console.error(
          "Password reset email failed:",
          emailError.message
        );

        // Remove token if email failed

        user.resetPasswordToken =
          undefined;

        user.resetPasswordTokenExpires =
          undefined;

        await user.save();

        return res.status(500).json({
          error:
            "Password reset email could not be sent. Please try again later.",
        });
      }

      console.log(
        "================================="
      );

      console.log(
        "PASSWORD RESET EMAIL SENT"
      );

      console.log(
        "Recipient:",
        user.email
      );

      console.log(
        "================================="
      );

      return res.status(200).json({
        success: true,

        message:
          "If an account exists with this email, a password reset link has been sent.",
      });

    } catch (error) {

      console.error(
        "Forgot Password Error:",
        error
      );

      return res.status(500).json({
        error:
          "Server error while processing password reset request.",
      });
    }
  }
);


// =====================================================
// RESET PASSWORD
// =====================================================

app.post(
  "/api/auth/reset-password",
  async (req, res) => {

    try {

      const {
        token,
        password,
      } = req.body;

      if (
        !token ||
        !password
      ) {
        return res.status(400).json({
          error:
            "Reset token and new password are required.",
        });
      }

      // =================================================
      // PASSWORD VALIDATION
      // =================================================

      if (
        !isStrongPassword(
          password
        )
      ) {
        return res.status(400).json({
          error:
            "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.",
        });
      }

      // =================================================
      // HASH TOKEN
      // =================================================

      const hashedToken =
        crypto
          .createHash("sha256")
          .update(token)
          .digest("hex");

      // =================================================
      // FIND USER
      // =================================================

      const user =
        await User.findOne({
          resetPasswordToken:
            hashedToken,

          resetPasswordTokenExpires: {
            $gt: new Date(),
          },
        });

      if (!user) {
        return res.status(400).json({
          error:
            "Password reset link is invalid or expired. Please request a new one.",
        });
      }

      // =================================================
      // GOOGLE USER PROTECTION
      // =================================================

      if (
        user.authProvider === "google"
      ) {

        user.resetPasswordToken =
          undefined;

        user.resetPasswordTokenExpires =
          undefined;

        await user.save();

        return res.status(400).json({
          error:
            "Google accounts cannot reset passwords here. Please continue with Google Login.",
        });
      }

      // =================================================
      // HASH NEW PASSWORD
      // =================================================

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      user.password =
        hashedPassword;

      // =================================================
      // REMOVE USED TOKEN
      // =================================================

      user.resetPasswordToken =
        undefined;

      user.resetPasswordTokenExpires =
        undefined;

      await user.save();

      console.log(
        "================================="
      );

      console.log(
        "PASSWORD RESET SUCCESSFUL"
      );

      console.log(
        "User:",
        user.email
      );

      console.log(
        "================================="
      );

      return res.status(200).json({
        success: true,

        message:
          "Password reset successfully. You can now log in with your new password.",
      });

    } catch (error) {

      console.error(
        "Reset Password Error:",
        error
      );

      return res.status(500).json({
        error:
          "Server error while resetting password.",
      });
    }
  }
);


// =====================================================
// GET ALL CONTENT
// =====================================================

app.get(
  "/api/contents",
  async (req, res) => {

    try {

      const items =
        await Content.find()
          .sort({
            createdAt: -1,
          });

      return res.status(200).json(
        items
      );

    } catch (error) {

      console.error(
        "Content Fetch Error:",
        error
      );

      return res.status(500).json({
        error:
          "Failed to fetch content.",
      });
    }
  }
);


// =====================================================
// CREATE CONTENT
// =====================================================

app.post(
  "/api/contents",
  async (req, res) => {

    try {

      const newItem =
        new Content({
          contentType:
            req.body.contentType ||
            "course",

          title:
            req.body.title,

          author:
            req.body.author ||
            req.body.developer ||
            "Verified Contributor",

          developer:
            req.body.developer ||
            req.body.author,

          image:
            req.body.image,

          cloudLink:
            req.body.cloudLink,

          description:
            req.body.description,
        });

      const savedItem =
        await newItem.save();

      return res.status(201).json(
        savedItem
      );

    } catch (error) {

      console.error(
        "Content Save Error:",
        error
      );

      return res.status(400).json({
        error:
          "Could not save content.",
      });
    }
  }
);


// =====================================================
// VIDEO UPLOAD
// =====================================================

app.post(
  "/api/contents/video-upload",
  upload.single("video"),

  async (
    req,
    res
  ) => {

    try {

      const videoPath =
        req.file
          ? `/uploads/${req.file.filename}`
          : null;

      const newCourse =
        new Content({
          contentType:
            "course",

          title:
            req.body.title,

          author:
            req.body.author,

          image:
            req.body.image,

          cloudLink:
            req.body.cloudLink,

          description:
            req.body.description,

          videoUrl:
            videoPath,
        });

      const savedCourse =
        await newCourse.save();

      return res.status(201).json(
        savedCourse
      );

    } catch (error) {

      console.error(
        "Video Upload Error:",
        error
      );

      return res.status(400).json({
        error:
          "Failed to upload video.",
      });
    }
  }
);


// =====================================================
// DELETE CONTENT
// =====================================================

app.delete(
  "/api/contents/:id",
  async (
    req,
    res
  ) => {

    try {

      const deletedItem =
        await Content.findByIdAndDelete(
          req.params.id
        );

      if (!deletedItem) {
        return res.status(404).json({
          message:
            "Content not found.",
        });
      }

      return res.status(200).json({
        message:
          "Content deleted successfully.",
      });

    } catch (error) {

      console.error(
        "Delete Content Error:",
        error
      );

      return res.status(500).json({
        error:
          "Failed to delete content.",
      });
    }
  }
);


// =====================================================
// ADMIN STATS
// =====================================================

app.get(
  "/api/admin/stats",
  async (
    req,
    res
  ) => {

    try {

      const totalCourses =
        await Content.countDocuments({
          contentType:
            "course",
        });

      const totalPdfs =
        await Content.countDocuments({
          contentType:
            "pdf",
        });

      const totalTools =
        await Content.countDocuments({
          contentType:
            "tool",
        });

      return res.status(200).json({

        totalCourses,

        totalPdfs,

        totalTools:
          totalTools || 14,

        activeLogins:
          1245,

        websiteViews:
          142050,

        courseDownloads:
          38450,

        pdfDownloads:
          19200,

        totalUsersJoined:
          85042,
      });

    } catch (error) {

      console.error(
        "Admin Stats Error:",
        error
      );

      return res.status(500).json({
        error:
          "Failed to fetch admin statistics.",
      });
    }
  }
);


// =====================================================
// SERVER
// =====================================================

app.listen(
  PORT,
  () => {

    console.log(
      "================================="
    );

    console.log(
      `Server running on http://localhost:${PORT}`
    );

    console.log(
      "================================="
    );
  }
);