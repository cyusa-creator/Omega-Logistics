import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getFirestore, collection, query, orderBy, limit,
  getDocs, addDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ===== Firebase config =====
const firebaseConfig = {
  apiKey: "AIzaSyBkDyxU2WAyy8mBuIH3RmzpnrNY7tea-NU",
  authDomain: "omega-logistics-bookings.firebaseapp.com",
  projectId: "omega-logistics-bookings"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ===== Leaflet Map =====
const map = L.map('map').setView([0, 0], 2);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { 
  attribution: '&copy; OpenStreetMap contributors' 
}).addTo(map);

let markers = [];

// ===== DOM Elements =====
const tbody = document.querySelector("#recentVisitorsTable tbody");
const totalElem = document.getElementById("totalVisitors");
const uniqueElem = document.getElementById("uniqueCountries");

// ===== Limit Writes (Prevent Too Much Logging) =====
function shouldLogVisitor() {
  const lastLog = localStorage.getItem("visitor_last_log");
  const now = Date.now();

  // Log once every 3 hours
  if (!lastLog || now - parseInt(lastLog) > 3 * 60 * 60 * 1000) {
    localStorage.setItem("visitor_last_log", now.toString());
    return true;
  }
  return false;
}

// ===== Log Visitor (Light Version) =====
async function logVisitor() {
  if (!shouldLogVisitor()) return;

  try {
    const response = await fetch("https://ipapi.co/json/");
    const geo = await response.json();

    await addDoc(collection(db, "visitorLogs"), {
      timestamp: serverTimestamp(),
      page: location.pathname,
      country: geo.country_name || "Unknown",
      city: geo.city || "Unknown",
      lat: geo.latitude || 0,
      lng: geo.longitude || 0
    });

  } catch (err) {
    console.error("Visitor logging failed:", err);
  }
}

// Log visitor once
logVisitor();

// ===== Load Visitors (Simple Version) =====
async function loadVisitors() {
  try {
    const visitorCol = collection(db, "visitorLogs");
    const visitorQuery = query(visitorCol, orderBy("timestamp", "desc"), limit(50));

    const snapshot = await getDocs(visitorQuery);

    let total = 0;
    let countries = new Set();

    tbody.innerHTML = "";
    markers.forEach(m => map.removeLayer(m));
    markers = [];

    snapshot.forEach(doc => {
      total++;
      const data = doc.data();
      countries.add(data.country || "Unknown");

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${data.timestamp?.toDate().toLocaleString() || "..."}</td>
        <td>${data.country || "Unknown"}</td>
        <td>${data.city || "Unknown"}</td>
      `;
      tbody.appendChild(tr);

      // Add marker
      if (data.lat && data.lng) {
        const marker = L.marker([data.lat, data.lng])
          .addTo(map)
          .bindPopup(`${data.city}, ${data.country}`);
        markers.push(marker);
      }
    });

    // Update stats
    totalElem.textContent = total;
    uniqueElem.textContent = countries.size;

    // Fit map
    if (markers.length > 0) {
      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds().pad(0.3));
    }

  } catch (err) {
    console.error("Loading visitors failed:", err);
  }
}

// Load when page opens
document.addEventListener("DOMContentLoaded", loadVisitors);
