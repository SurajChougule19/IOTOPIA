// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Your Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyB4a4NXYbLhAlNzN96sNj-NfgFos0wuhGM",
    authDomain: "carbon-tracker-ac302.firebaseapp.com",
    projectId: "carbon-tracker-ac302",
    storageBucket: "carbon-tracker-ac302.firebasestorage.app",
    messagingSenderId: "776603784693",
    appId: "1:776603784693:web:a95f8f4ef025e84cf63cbc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const loginForm = document.getElementById("loginForm");

// Handle Login
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // REMOVED the "Role" line which was causing the error
    const userId = document.getElementById("userId").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    try {
        // Trick: Use userId as email (Firebase requires email format)
        const email = userId + "@demo.com";

        // Firebase Authentication
        await signInWithEmailAndPassword(auth, email, password);

        // Fetch User data from Firestore
        const userDoc = await getDoc(doc(db, "users", userId));

        if (userDoc.exists()) {
            const data = userDoc.data();

            // REMOVED the "role" check
            if (data.username === username) {
                alert("✅ Login Successful! Redirecting to dashboard...");
                // CHANGED this line to point to the correct dashboard file
                window.location.href = "dash2.html"; 
            } else {
                alert("❌ Username does not match our records.");
            }
        } else {
            alert("❌ User ID not found in database.");
        }
    } catch (error) {
        alert("❌ Login failed: " + error.message);
    }
});