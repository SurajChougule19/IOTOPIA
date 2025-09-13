import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Get values from the NEW form fields
    const userId = document.getElementById("userId").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // --- This is the logic that matches your login page ---
    try {
        // 1. Create a fake email for Authentication, just like the login page does
        const authEmail = userId + "@demo.com";
        const userCredential = await createUserWithEmailAndPassword(auth, authEmail, password);
        
        // 2. Save the user data in Firestore with the User ID as the document ID
        await setDoc(doc(db, "users", userId), {
            username: username,
            userId: userId 
        });

        alert("✅ Signup successful! You can now log in with your new User ID.");
        window.location.href = "login.html";

    } catch (error) {
        console.error("Error signing up:", error);
        alert("Error signing up: " + error.message);
    }
});