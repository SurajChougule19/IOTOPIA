// backend/functions/index.js
require("ethers")
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");

admin.initializeApp();
const db = admin.firestore();

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// Helper: compute simple stats (prediction + fraud)
function computeStats(entries) {
  // entries should be oldest -> newest array of { carbon, timestamp }
  const last = entries.length ? entries[entries.length - 1].carbon || 0 : 0;
  const last3 = entries.slice(-3).map(e => e.carbon || 0);
  const avg3 = last3.length ? last3.reduce((s, v) => s + v, 0) / last3.length : last;
  const prediction = Math.round(avg3 * 1.05);

  // fraud heuristic over last7: if latest deviates > 2*std
  const last7 = entries.slice(-7).map(e => e.carbon || 0);
  const mean7 = last7.length ? last7.reduce((s, v) => s + v, 0) / last7.length : last;
  const variance = last7.length ? last7.reduce((s, v) => s + Math.pow(v - mean7, 2), 0) / last7.length : 0;
  const std7 = Math.sqrt(variance);
  const fraud = (last7.length >= 3 && Math.abs(last - mean7) > 2 * std7);

  return { lastCarbon: last, prediction, fraud, entriesCount: entries.length };
}
exports.api = functions.https.onRequest(app);