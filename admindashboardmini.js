import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { 
  getFirestore, doc, getDoc, collection, getDocs,
  query, where, orderBy, limit, onSnapshot 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import "https://cdn.jsdelivr.net/npm/chart.js";

// ---------------- FIREBASE CONFIG ----------------
const firebaseConfig = {
  apiKey: "AIzaSyBkDyxU2WAyy8mBuIH3RmzpnrNY7tea-NU",
  authDomain: "omega-logistics-bookings.firebaseapp.com",
  projectId: "omega-logistics-bookings"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --------------- LIVE VISITORS TABLE -----------------
const visitorCol = collection(db, "visitorLogs");
const visitorQuery = query(visitorCol, orderBy("timestamp", "desc"), limit(50));

onSnapshot(visitorQuery, snapshot => {
  const tbody = document.querySelector("#recentVisitorsTable tbody");
  tbody.innerHTML = "";

  const countries = new Set();

  snapshot.forEach(doc => {
    const data = doc.data();
    countries.add(data.country);

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${data.timestamp?.toDate().toLocaleString() || "..."}</td>
      <td>${data.page || "-"}</td>
      <td>${data.country || "-"}</td>
      <td>${data.city || "-"}</td>
      <td>${data.userAgent || "-"}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("totalVisitors").textContent = snapshot.size;
  document.getElementById("uniqueCountries").textContent = countries.size;
});

// ---------------- ROLE BASED ACCESS -----------------
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const docRef = doc(db, "admins", user.uid);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    alert("⚠️ You are not authorized to access this dashboard.");
    await signOut(auth);
    window.location.href = "login.html";
    return;
  }

  const adminData = docSnap.data();
  const role = adminData.role || "staff";

  localStorage.setItem("adminRole", role);
  localStorage.setItem("adminEmail", adminData.email || user.email);

  const nav = document.querySelector(".nav-links");

  if (role === "Editor") {
    nav.innerHTML = `
      <a href="admindashboard.html">Admin Dashboard</a>
      <a href="#">Bookings Management</a>
      <a href="#">Live Visitors</a>
      <a href="#">Admin Settings</a>
    `;
  } else if (role === "Moderator") {
    nav.innerHTML = `
      <a href="admindashboard.html">Admin Dashboard</a>
      <a href="dashboard.html">Bookings Management</a>
      <a href="#">Live Visitors</a>
      <a href="#">Admin Settings</a>
    `;
  } else if (role === "super") {
    nav.innerHTML = `
      <a href="admindashboard.html">Admin Dashboard</a>
      <a href="dashboard.html">Bookings Management</a>
      <a href="livevisitors.html">Live Visitors</a>
      <a href="adminsettings.html">Admin Settings</a>
    `;
  }

  // Load counts AFTER nav setup
  await loadCounts();
  await renderChart("month");
});

// ----------------- LOGOUT ------------------
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

// ----------------- BOOKINGS & MESSAGES COUNTS --------------
async function loadCounts() {
  const bookingsRef = collection(db, "bookings");
  const messagesRef = collection(db, "messages");

  // ---- Manual Count (NO QUOTA ERROR) -----
  const bookingDocs = await getDocs(bookingsRef);
  let totalBookings = bookingDocs.size;
  let pendingBookings = 0;

  bookingDocs.forEach(doc => {
    const b = doc.data();
    if (b.status?.toLowerCase() === "pending") pendingBookings++;
  });

  // Messages count
  const msgDocs = await getDocs(messagesRef);
  let msgCount = msgDocs.size;

  // Update UI
  document.getElementById("totalBookings").textContent = totalBookings;
  document.getElementById("pendingBookings").textContent = pendingBookings;
  document.getElementById("messagesCount").textContent = msgCount;
}

// ---------------- BOOKINGS CHART ----------------
let chart;

async function renderChart(viewType = "month") {
  const bookingsSnap = await getDocs(collection(db, "bookings"));
  const bookings = bookingsSnap.docs.map(doc => doc.data());

  const monthlyCounts = {};
  const dailyCounts = {};

  bookings.forEach(b => {
    if (!b.date) return;

    const dateObj = new Date(b.date);
    const monthLabel = dateObj.toLocaleString("default", { month: "short", year: "numeric" });
    const dayLabel = dateObj.toLocaleDateString("default", { day: "2-digit", month: "short", year: "numeric" });

    monthlyCounts[monthLabel] = (monthlyCounts[monthLabel] || 0) + 1;
    dailyCounts[dayLabel] = (dailyCounts[dayLabel] || 0) + 1;
  });

  const ctx = document.getElementById("monthChart").getContext("2d");

  if (chart) chart.destroy();

  const labels = viewType === "month" ? Object.keys(monthlyCounts) : Object.keys(dailyCounts);
  const values = viewType === "month" ? Object.values(monthlyCounts) : Object.values(dailyCounts);

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: viewType === "month" ? "Bookings Per Month" : "Bookings Per Day",
        data: values,
        backgroundColor: viewType === "month" ? "#0a84ff" : "#238636",
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

document.getElementById("monthViewBtn").addEventListener("click", () => {
  renderChart("month");
  document.getElementById("monthViewBtn").classList.add("active");
  document.getElementById("dayViewBtn").classList.remove("active");
});

document.getElementById("dayViewBtn").addEventListener("click", () => {
  renderChart("day");
  document.getElementById("dayViewBtn").classList.add("active");
  document.getElementById("monthViewBtn").classList.remove("active");
});
