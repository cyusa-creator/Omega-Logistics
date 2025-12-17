
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getFirestore, collection, onSnapshot, doc, updateDoc, deleteDoc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { 
  getAuth, onAuthStateChanged, signOut 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import "https://cdn.jsdelivr.net/npm/chart.js";
import "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
import "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js";

// =========================
// 🔥 Firebase Configuration
// =========================
const firebaseConfig = {
  apiKey: "AIzaSyBkDyxU2WAyy8mBuIH3RmzpnrNY7tea-NU",
  authDomain: "omega-logistics-bookings.firebaseapp.com",
  projectId: "omega-logistics-bookings"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// =========================
// 🔐 Authentication
// =========================
onAuthStateChanged(auth, user => { 
  if (!user) location.href = "login.html"; 
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  signOut(auth)
    .then(() => {
      alert("Logged out!");
      window.location.href = "login.html";
    })
    .catch(err => alert("Logout error: " + err.message));
});

// =========================
// 📌 BOOKINGS TABLE
// =========================
let bookings = [];
const table = document.getElementById("bookingRows");

function renderTable() {
  table.innerHTML = "";

  bookings.forEach(b => {
    table.innerHTML += `
      <tr>
        <td data-label="Name">${b.name}</td>
        <td data-label="Phone">${b.tel}</td>
        <td data-label="Pickup">${b.pickup}</td>
        <td data-label="Delivery">${b.delivery}</td>
        <td data-label="Cargo">${b.cargo}</td>
        <td data-label="Message">${b.message}</td>
        <td data-label="Status"><span class="status-badge ${b.status || 'pending'}">${b.status || 'pending'}</span></td>
        <td data-label="Actions">
          <button class="done" onclick="markDone('${b.id}', '${b.name}', '${b.tel}')">Done</button>
          <button class="delete" onclick="deleteBooking('${b.id}')">Delete</button>
        </td>
        <td data-label="Date">${new Date(b.date).toLocaleString()}</td>
      </tr>
    `;
  });
}

// =========================
// ✉ EMAIL NOTIFICATION SYSTEM
// =========================
// Uses "smtpjs.com" – add this to your HTML:
// <script src="https://smtpjs.com/v3/smtp.js"></script>

function sendEmail(subject, message) {
  Email.send({
    SecureToken: "YOUR_SMTPJS_TOKEN",
    To: "yourcompanyemail@gmail.com",
    From: "yourcompanyemail@gmail.com",
    Subject: subject,
    Body: message
  });
}

// =========================
// 🔁 REAL-TIME BOOKINGS
// =========================
let lastSnapshot = [];

onSnapshot(collection(db, "bookings"), snap => {
  const newData = snap.docs.map(d => ({ id: d.id, ...d.data() }));

  // detect new bookings
  if (lastSnapshot.length > 0) {
    newData.forEach(b => {
      const exists = lastSnapshot.find(x => x.id === b.id);
      if (!exists) {
        sendEmail(
          "New Booking Received",
          `
            New booking from ${b.name}<br>
            Phone: ${b.tel}<br>
            Pickup: ${b.pickup}<br>
            Delivery: ${b.delivery}<br>
            Cargo: ${b.cargo}
          `
        );
      }
    });
  }

  lastSnapshot = newData;
  bookings = newData;

  renderTable();
  renderChart(currentView);
});

// =========================
// ✏️ Booking Actions
// =========================
window.markDone = (id, name, tel) => {
  updateDoc(doc(db, "bookings", id), { status: "completed" });

  // send email notification
  sendEmail(
    "Booking Completed",
    `
      Booking Completed:<br>
      Client: ${name}<br>
      Phone: ${tel}<br>
      Status changed to COMPLETED.
    `
  );
};

window.deleteBooking = id => {
  if (confirm("Delete this booking?")) {
    deleteDoc(doc(db, "bookings", id));
  }
};

// =========================
// 📊 CHART SYSTEM
// =========================
let chart;
let currentView = 'month';

function renderChart(viewType = 'month') {
  currentView = viewType;

  const monthlyCounts = {};
  const dailyCounts = {};

  bookings.forEach(b => {
    if (!b.date) return;

    const d = new Date(b.date);
    const month = d.toLocaleString('default', { month: 'short', year: 'numeric' });
    const day = d.toLocaleDateString('default', { day: "2-digit", month: "short", year: "numeric" });

    monthlyCounts[month] = (monthlyCounts[month] || 0) + 1;
    dailyCounts[day] = (dailyCounts[day] || 0) + 1;
  });

  const ctx = document.getElementById("monthChart").getContext("2d");
  if (chart) chart.destroy();

  const labels = viewType === "month" ? Object.keys(monthlyCounts) : Object.keys(dailyCounts);
  const values = viewType === "month" ? Object.values(monthlyCounts) : Object.values(dailyCounts);

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: viewType === "month" ? "Bookings Per Month" : "Bookings Per Day",
        data: values,
        backgroundColor: "#0a84ff",
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

// =========================
// ✔ SORTING
// =========================
window.sortByName = () => {
  bookings.sort((a, b) => a.name.localeCompare(b.name));
  renderTable();
};

window.sortByDate = () => {
  bookings.sort((a, b) => new Date(a.date) - new Date(b.date));
  renderTable();
};

// =========================
// ✔ EXPORT TO EXCEL
// =========================
window.exportExcel = () => {
  const data = bookings.map(b => ({
    Name: b.name,
    Phone: b.tel,
    Pickup: b.pickup,
    Delivery: b.delivery,
    Cargo: b.cargo,
    Message: b.message,
    Status: b.status || "pending",
    Date: new Date(b.date).toLocaleString()
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Bookings");
  XLSX.writeFile(wb, "Omega_Bookings.xlsx");
};

// =========================
// ✔ PRINT PDF
// =========================
window.printPDF = () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text("Omega Logistics - Bookings Report", 14, 15);

  const tableData = bookings.map(b => [
    b.name,
    b.tel,
    b.pickup,
    b.delivery,
    b.cargo,
    b.status || "pending",
    new Date(b.date).toLocaleString()
  ]);

  doc.autoTable({
      head: [["Name", "Phone", "Pickup", "Delivery", "Cargo", "Status", "Date"]],
      body: tableData,
      startY: 25
  });

  doc.save("Omega_Bookings_Report.pdf");
};

// =========================
// ✔ BUTTONS
// =========================
document.getElementById("monthViewBtn").addEventListener("click", () => {
  renderChart("month");
});
document.getElementById("dayViewBtn").addEventListener("click", () => {
  renderChart("day");
});

renderChart("month");

