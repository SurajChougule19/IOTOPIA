// backend/functions/index.js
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

// --------------------- GET /dashboard ---------------------
// Public for now (remove comments to add auth middleware later)
app.get("/dashboard", async (req, res) => {
  try {
    // 1) load industries
    const indsSnap = await db.collection("industries").get();
    const industriesMap = {};
    indsSnap.forEach(d => {
      industriesMap[d.id] = { id: d.id, ...(d.data() || {}) };
    });

    // 2) load recent emissions (limit for performance)
    const emissionsSnap = await db.collection("emissions")
      .orderBy("timestamp", "asc")   // oldest -> newest
      .get(); // small projects ok; for large datasets, query per industry with limit
    
    // group emissions by industryId
    const grouped = {};
    emissionsSnap.forEach(doc => {
      const e = doc.data();
      const id = e.industryId || e.industryName || "UNKNOWN";
      if (!grouped[id]) grouped[id] = [];
      grouped[id].push({
        carbon: e.carbon || 0,
        timestamp: e.timestamp ? e.timestamp.toDate().toISOString() : null
      });
    });

    const results = [];

    // Build results for industries that have emissions
    for (const [indId, entries] of Object.entries(grouped)) {
      const stats = computeStats(entries);
      const industryDoc = industriesMap[indId] || {};
      results.push({
        id: indId,
        name: industryDoc.name || indId,
        credits: industryDoc.credits || 0,
        lastCarbon: stats.lastCarbon,
        prediction: stats.prediction,
        fraud: stats.fraud,
        entriesCount: stats.entriesCount
      });
      // mark processed
      delete industriesMap[indId];
    }

    // Add any industries that have no emissions yet
    for (const [id, ind] of Object.entries(industriesMap)) {
      results.push({
        id,
        name: ind.name || id,
        credits: ind.credits || 0,
        lastCarbon: ind.lastCarbon || 0,
        prediction: Math.round((ind.lastCarbon || 0) * 1.05),
        fraud: false,
        entriesCount: 0
      });
    }

    // Compose response
    const response = {
      industries: results,
      fetchedAt: new Date().toISOString()
    };

    return res.json(response);
  } catch (err) {
    console.error("Error in /dashboard:", err);
    return res.status(500).json({ error: err.message || String(err) });
  }
});

exports.api = functions.https.onRequest(app);