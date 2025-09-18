const express = require("express");
const router = express.Router();
const { supabase, supabaseAdmin } = require("../config/supabase");
const { validateSignup, validateLogin } = require("../middleware/validation");

router.use(express.json());

router.post("/signup", validateSignup, async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const { data: usersData, error: userDetailsError } =
      await supabaseAdmin.auth.admin.listUsers();

    if (userDetailsError) {
      console.error("Error listing users:", userDetailsError);
      return res.status(403).json({
        success: false,
        message: "Permission denied. Admin privileges required to list users.",
      });
    }

    const existingUser = usersData.users.find((user) => user.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email is already in use. Please use a different email.",
      });
    }

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          name: name || "",
          created_at: new Date().toISOString(),
        },
        emailRedirectTo: "https://hmo-ai-assist-stage.bitcotapps.com/signup",
      },
    });

    if (data.user) {
      const emailConfirmationRequired = !data.session;
      return res.status(201).json({
        success: true,
        message: emailConfirmationRequired
          ? "Account created successfully! Please check your email and click the confirmation link to activate your account."
          : "Account created and signed in successfully",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create user account",
    });
  } catch (error) {
    console.error("Signup catch error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during signup",
    });
  }
});

// Login route
router.post("/login", validateLogin, async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      if (error.message.includes("Invalid login credentials")) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      if (error.message.includes("Email not confirmed")) {
        return res.status(401).json({
          success: false,
          message: "Please confirm your email address before signing in",
        });
      }

      return res.status(401).json({
        success: false,
        message: error.message || "Authentication failed",
      });
    }

    if (!data.user || !data.session) {
      console.error("Supabase login error: No user or session data returned");
      return res.status(401).json({
        success: false,
        message: "Authentication failed",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: {
          id: data.user.id,
          email: data.user.email,
          name: data.user.user_metadata?.name || "",
          last_sign_in: data.user.last_sign_in_at,
        },
        session: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
          expires_at: data.session.expires_at,
          token_type: data.session.token_type,
        },
      },
    });
  } catch (error) {
    console.error("Login error:", error.message, error.stack);
    res.status(500).json({
      success: false,
      message: "Internal server error during login",
    });
  }
});
// Export the router
module.exports = router;
