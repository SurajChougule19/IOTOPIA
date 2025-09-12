// Import required modules
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");

// Initialize Firebase Admin
admin.initializeApp();

// Firestore reference
const db = admin.firestore();

// Create Express app
const app = express();
app.use(cors({ origin: true }));

// -------------------------
// API ROUTES
// -------------------------

// Add a new user
app.post("/addUser", async (req, res) => {
  try {
    const { userId, username, password } = req.body;

    if (!userId || !username || !password) {
      return res.status(400).send("Missing fields");
    }

    await db.collection("users").doc(userId).set({
      username,
      password,
    });

    return res.status(200).send("User added successfully");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error adding user");
  }
});

// Get all users
app.get("/getUsers", async (req, res) => {
  try {
    const snapshot = await db.collection("users").get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return res.status(200).json(users);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error fetching users");
  }
});

// Expose Express API as Firebase Function
exports.api = functions.https.onRequest(app);