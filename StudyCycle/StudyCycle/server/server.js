
// Import packages
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import Supabase clients
const supabase = require("./supabase");
const createAuthClient = require("./supabaseAuth");

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the StudyCycle API!"
  });
});

// Test route
app.get("/api/test", (req, res) => {
  res.json({
    message: "StudyCycle backend is working!"
  });
});

// REGISTER ROUTE
app.post("/api/auth/register", async (req, res) => {
  try {
    const { full_name, email, password, university } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: "Please fill in all required fields."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters."
      });
    }

    const authClient = createAuthClient();

    const { data, error } = await authClient.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: {
          full_name: full_name.trim(),
          university: university || ""
        }
      }
    });

    if (error) {
      return res.status(400).json({
        message: error.message
      });
    }

    // Create the student's profile
    if (data.user) {
      const { error: profileError } = await supabase
        .from("profiles")
        .upsert({
          id: data.user.id,
          full_name: full_name.trim(),
          email: email.trim().toLowerCase(),
          university: university || ""
        });

      if (profileError) {
        console.error("Profile error:", profileError.message);

        return res.status(500).json({
          message: "Account created, but profile setup failed. Please contact support."
        });
      }
    }

    res.status(201).json({
      message: data.session
        ? "Account created successfully!"
        : "Account created! Please check your email to confirm your account.",
      user: data.user,
      session: data.session
    });

  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      message: "Something went wrong during registration."
    });
  }
});

// LOGIN ROUTE
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter your email and password."
      });
    }

    const authClient = createAuthClient();

    const { data, error } = await authClient.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password
    });

    if (error) {
      return res.status(401).json({
        message: error.message
      });
    }

    res.json({
      message: "Login successful!",
      user: data.user,
      session: data.session
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      message: "Something went wrong during login."
    });
  }
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`StudyCycle server running on port ${PORT}`);
});
