
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const User = require("./models/User");
const Donor = require("./models/Donor");
const Request = require("./models/Request");
const BloodGroup = require("./models/BloodGroup");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

// ===============================
// JWT VERIFY TOKEN
// ===============================

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access Denied. Please Login!"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET is missing"
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or Expired Token"
    });
  }
};

// ===============================
// MONGODB CONNECTION
// ===============================

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MISTI MongoDB Connected!"))
  .catch((error) => {
    console.log("MongoDB Error:", error.message);
  });

// ===============================
// HOME ROUTE
// ===============================

app.get("/", (req, res) => {
  res.send("MISTI Blood Bank Backend is Running!");
});

// ===============================
// USER REGISTRATION
// ===============================

app.post("/api/users/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters"
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: cleanEmail
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = new User({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword
    });

    await user.save();

    // Registration debugging
    console.log("REGISTERED USER:", user.email);

    const checkUser = await User.findOne({
      email: cleanEmail
    });

    console.log(
      "USER SAVED IN DATABASE:",
      checkUser ? "YES" : "NO"
    );

    return res.status(201).json({
      message: "Registration Successful!"
    });

  } catch (error) {
    console.log("Registration Error:", error.message);

    return res.status(500).json({
      message: "Registration Failed"
    });
  }
});

// ===============================
// USER LOGIN
// ===============================

app.post("/api/users/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: cleanEmail
    });

    console.log("LOGIN EMAIL:", cleanEmail);
    console.log("USER FOUND:", user ? "YES" : "NO");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET is missing"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Login Successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.log("Login Error:", error.message);

    return res.status(500).json({
      message: "Login Failed"
    });
  }
});

// ===============================
// ADD DONOR
// ===============================

app.post("/api/donors", async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();

    res.status(201).json({
      message: "Donor saved successfully!",
      donor
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

// ===============================
// GET DONORS
// ===============================

app.get("/api/donors", async (req, res) => {
  try {
    const donors = await Donor.find();
    res.json(donors);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// DELETE DONOR
// ===============================

app.delete("/api/donors/:id", async (req, res) => {
  try {
    const donor = await Donor.findByIdAndDelete(req.params.id);

    if (!donor) {
      return res.status(404).json({
        error: "Donor not found"
      });
    }

    res.json({
      message: "Donor Deleted Successfully!"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// UPDATE DONOR
// ===============================

app.put("/api/donors/:id", async (req, res) => {
  try {
    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!donor) {
      return res.status(404).json({
        error: "Donor not found"
      });
    }

    res.json({
      message: "Donor Updated Successfully!",
      donor
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

// ===============================
// ADD BLOOD REQUEST
// ===============================

app.post("/api/requests", verifyToken, async (req, res) => {
  try {
    const bloodRequest = new Request({
      ...req.body,
      userId: req.userId
    });

    await bloodRequest.save();

    res.status(201).json({
      message: "Blood Request Saved Successfully!",
      bloodRequest
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

// ===============================
// GET ALL REQUESTS
// ===============================

app.get("/api/requests", async (req, res) => {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// GET MY REQUESTS
// ===============================

app.get("/api/my-requests", verifyToken, async (req, res) => {
  try {
    const requests = await Request.find({
      userId: req.userId
    });

    res.json(requests);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// UPDATE MY REQUEST
// ===============================

app.put("/api/requests/:id", verifyToken, async (req, res) => {
  try {
    const { name, mobile, bloodGroup, city } = req.body;

    const bloodRequest = await Request.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.userId
      },
      {
        name,
        mobile,
        bloodGroup,
        city
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!bloodRequest) {
      return res.status(404).json({
        message: "Request not found or access denied"
      });
    }

    res.json({
      message: "Blood Request Updated Successfully!",
      bloodRequest
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

// ===============================
// DELETE MY REQUEST
// ===============================

app.delete("/api/requests/:id", verifyToken, async (req, res) => {
  try {
    const bloodRequest = await Request.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!bloodRequest) {
      return res.status(404).json({
        message: "Request not found or access denied"
      });
    }

    res.json({
      message: "Blood Request Deleted Successfully!"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// ADD BLOOD GROUP
// ===============================

app.post("/api/blood-groups", async (req, res) => {
  try {
    if (!req.body.group) {
      return res.status(400).json({
        message: "Blood group is required"
      });
    }

    const bloodGroup = new BloodGroup({
      group: req.body.group.toUpperCase()
    });

    await bloodGroup.save();

    res.status(201).json({
      message: "Blood Group Added Successfully!",
      bloodGroup
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

// ===============================
// GET BLOOD GROUPS
// ===============================

app.get("/api/blood-groups", async (req, res) => {
  try {
    const groups = await BloodGroup.find();
    res.json(groups);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// DELETE BLOOD GROUP
// ===============================

app.delete("/api/blood-groups/:id", async (req, res) => {
  try {
    const bloodGroup = await BloodGroup.findByIdAndDelete(req.params.id);

    if (!bloodGroup) {
      return res.status(404).json({
        error: "Blood Group not found"
      });
    }

    res.json({
      message: "Blood Group Deleted Successfully!"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// UPDATE BLOOD GROUP
// ===============================

app.put("/api/blood-groups/:id", async (req, res) => {
  try {
    if (!req.body.group) {
      return res.status(400).json({
        message: "Blood group is required"
      });
    }

    const bloodGroup = await BloodGroup.findByIdAndUpdate(
      req.params.id,
      { group: req.body.group.toUpperCase() },
      { new: true, runValidators: true }
    );

    if (!bloodGroup) {
      return res.status(404).json({
        error: "Blood Group not found"
      });
    }

    res.json({
      message: "Blood Group Updated Successfully!",
      bloodGroup
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

// ===============================
// START SERVER
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
