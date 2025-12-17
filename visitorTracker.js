import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getFirestore, collection, addDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// =====================
//  FIREBASE CONFIG
// =====================
const firebaseConfig = {
  apiKey: "AIzaSyBkDyxU2WAyy8mBuIH3RmzpnrNY7tea-NU",
  authDomain: "omega-logistics-bookings.firebaseapp.com",
  projectId: "omega-logistics-bookings"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// =====================
//  LIMIT WRITES (VERY IMPORTANT)
// =====================
// Logs only once every 6 hours to avoid quota exceeded
function allowLog() {
  const last = localStorage.getItem("visitor_log_time");
  const now = Date.now();

  if (!last || now - last > 6 * 60 * 60 * 1000) {
    localStorage.setItem("visitor_log_time", now);
    return true;
  }
  return false;
}

// =====================
//  LOG VISITOR (SAFE)
// =====================
async function logVisitor() {
  if (!allowLog()) return; // Prevents too many writes

  try {
    const res = await fetch("https://ipapi.co/json/");
    const loc = await res.json();

    await addDoc(collection(db, "visitorLogs"), {
      timestamp: serverTimestamp(),
      country: loc.country_name || "Unknown",
      city: loc.city || "Unknown",
      lat: loc.latitude || 0,
      lng: loc.longitude || 0
    });

    console.log("Visitor logged safely.");
  } catch (err) {
    console.error("Log error:", err);
  }
}

logVisitor();
