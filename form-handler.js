// form-handler.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore, collection, addDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// --------- Firebase config (your project) ----------
const firebaseConfig = {
  apiKey: "AIzaSyBkDyxU2WAyy8mBuIH3RmzpnrNY7tea-NU",
  authDomain: "omega-logistics-bookings.firebaseapp.com",
  projectId: "omega-logistics-bookings"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Small helper: get geo info (best-effort)
async function getGeo() {
  try {
    const r = await fetch("https://ipapi.co/json/");
    if (!r.ok) return {};
    return await r.json();
  } catch (e) {
    return {};
  }
}

// Generic submit handler for any form (contact or booking)
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const statusEl = form.querySelector(".status") || form.querySelector("[id$='Status']");
  statusEl.textContent = "Sending...";
  form.querySelector("button[type=submit]").disabled = true;

  try {
    const to = form.dataset.to || "cyusachr12@gmail.com"; // recipient
    // Build FormData for FormSubmit AJAX
    const fd = new FormData(form);

    // add reply-to and nice fields if present
    const email = fd.get("email") || fd.get("from_email") || "";
    if (email) fd.set("_replyto", email);

    // Use AJAX endpoint
    const url = `https://formsubmit.co/ajax/${encodeURIComponent(to)}`;

    // POST to FormSubmit
    const res = await fetch(url, {
      method: "POST",
      body: fd
    });

    const txt = await res.text();
    // FormSubmit returns status code 200 on success.
    if (!res.ok) {
      statusEl.textContent = "❌ Failed to send. Please check the form and try again.";
      console.error("FormSubmit error:", res.status, txt);
      form.querySelector("button[type=submit]").disabled = false;
      return;
    }

    // Save to Firestore (different collection per form)
    const geo = await getGeo();
    const common = {
      timestamp: serverTimestamp(),
      ipGeo: {
        ip: geo.ip || null,
        city: geo.city || null,
        country: geo.country_name || null,
        latitude: geo.latitude || null,
        longitude: geo.longitude || null
      }
    };

    if (form.id === "contactForm") {
      // gather fields
      const payload = {
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        subject: fd.get("subject"),
        message: fd.get("message"),
        ...common
      };
      await addDoc(collection(db, "messages"), payload);
    } else if (form.id === "bookingForm") {
      const payload = {
        name: fd.get("name"),
        email: fd.get("email"),
        company: fd.get("company"),
        delivery: fd.get("delivery"),
        cargo: fd.get("cargo"),
        tel: fd.get("tel"),
        pickup: fd.get("pickup") || fd.get("bk_pickup"),
        date: fd.get("date") || fd.get("bk_date"),
        notes: fd.get("notes") || fd.get("bk_notes") || fd.get("message"),
        status: "pending",
        dateCreated: new Date().toISOString(),
        ...common
      };
      await addDoc(collection(db, "bookings"), payload);
    } else {
      // generic fallback: store everything in messages
      const obj = {};
      fd.forEach((v, k) => obj[k] = v);
      await addDoc(collection(db, "messages"), { ...obj, ...common });
    }

    // Success UI
    statusEl.textContent = "✅ Sent successfully. Thank you!";
    form.reset();
  } catch (err) {
    console.error("Error sending or saving:", err);
    statusEl.textContent = "❌ Failed to send or save message. Please try again.";
  } finally {
    form.querySelector("button[type=submit]").disabled = false;
  }
}

// attach handler to both forms if present
document.addEventListener("DOMContentLoaded", () => {
  const contact = document.getElementById("contactForm");
  if (contact) contact.addEventListener("submit", handleSubmit);

  const booking = document.getElementById("bookingForm");
  if (booking) booking.addEventListener("submit", handleSubmit);
});
