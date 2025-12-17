import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut, updatePassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, getDocs, setDoc, updateDoc, deleteDoc, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBkDyxU2WAyy8mBuIH3RmzpnrNY7tea-NU",
  authDomain: "omega-logistics-bookings.firebaseapp.com",
  projectId: "omega-logistics-bookings"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

let currentRole = "Editor";
let currentUserUID = "";

// -------------------- Protect Page & Get Role --------------------
onAuthStateChanged(auth, async (user) => {
  if (!user) return location.href = "login.html";

  currentUserUID = user.uid;
  const adminDoc = await getDoc(doc(db, "admins", user.uid));
  if (!adminDoc.exists()) {
    alert("⚠️ Access Denied. You are not an admin.");
    return signOut(auth);
  }

  currentRole = adminDoc.data().role || "Editor";

  setupUIByRole();
  await logLogin(user);
  loadAdmins();
  loadRoles();
  loadLoginActivity();
});

// -------------------- RBAC UI --------------------
function setupUIByRole() {
  if (currentRole !== "Super Admin") {
    document.getElementById("addAdminSection").style.display = "none";
    document.getElementById("rolesSection").style.display = "none";
    if (currentRole === "Moderator") document.getElementById("allAdminsSection").style.display = "none";
  }
}

// -------------------- Logout --------------------
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

// -------------------- Change Password --------------------
document.getElementById("changePasswordBtn").addEventListener("click", async () => {
  const newPass = document.getElementById("newPassword").value.trim();
  if (!newPass) return alert("Enter a new password");
  try {
    await updatePassword(auth.currentUser, newPass);
    alert("✅ Password Updated Successfully");
  } catch (err) {
    alert("⚠️ " + err.message);
  }
});

// -------------------- Add New Admin --------------------
document.getElementById("addAdminBtn").addEventListener("click", async () => {
  if (currentRole !== "Super Admin") return alert("⚠️ Only Super Admin can add admins");
  const email = document.getElementById("newAdminEmail").value.trim();
  const pass = document.getElementById("newAdminPassword").value.trim();
  const role = document.getElementById("newAdminRole").value;
  if (!email || !pass) return alert("Fill in all fields");
  if (role === "Super Admin" && !confirm("Are you sure you want to create another Super Admin?")) return;
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    await setDoc(doc(db, "admins", cred.user.uid), {
      email,
      status: "active",
      createdAt: new Date().toISOString(),
      role
    });
    alert("✅ New Admin Added Successfully");
    loadAdmins();
    loadRoles();
  } catch (err) { alert("⚠️ " + err.message); }
});

// -------------------- Load Admins --------------------
async function loadAdmins() {
  const tableBody = document.querySelector("#adminTable tbody");
  tableBody.innerHTML = "";
  const snap = await getDocs(collection(db, "admins"));
  snap.forEach(docu => {
    const a = docu.data();
    if (currentRole !== "Super Admin" && a.role === "Super Admin") return;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td data-label="Email">${a.email}</td>
      <td data-label="Status">${a.status}</td>
      <td data-label="Date Added">${new Date(a.createdAt).toLocaleString()}</td>
      <td data-label="Actions">
        <button class="action-btn edit" data-id="${docu.id}"><i class="fa fa-edit"></i></button>
        <button class="action-btn disable" data-id="${docu.id}"><i class="fa fa-ban"></i></button>
        <button class="action-btn delete" data-id="${docu.id}"><i class="fa fa-trash"></i></button>
      </td>`;
    tableBody.appendChild(row);
  });

  document.querySelectorAll(".edit").forEach(btn => btn.addEventListener("click", () => editAdmin(btn.dataset.id)));
  document.querySelectorAll(".disable").forEach(btn => btn.addEventListener("click", () => disableAdmin(btn.dataset.id)));
  document.querySelectorAll(".delete").forEach(btn => {
    if (currentRole !== "Super Admin") btn.style.display = "none";
    btn.addEventListener("click", () => deleteAdmin(btn.dataset.id));
  });
}

// -------------------- Edit / Disable / Delete --------------------
async function editAdmin(adminId) {
  if (currentRole !== "Super Admin") return alert("⚠️ Only Super Admin can edit email");
  const newEmail = prompt("Enter new email:");
  if (!newEmail) return;
  await updateDoc(doc(db, "admins", adminId), { email: newEmail });
  alert("✅ Updated");
  loadAdmins();
  loadRoles();
}

async function disableAdmin(adminId) {
  if (currentRole !== "Super Admin") return alert("⚠️ Only Super Admin can disable admins");
  if (!confirm("Disable this admin?")) return;
  await updateDoc(doc(db, "admins", adminId), { status: "disabled" });
  alert("✅ Disabled");
  loadAdmins();
}

async function deleteAdmin(adminId) {
  if (currentRole !== "Super Admin") return alert("⚠️ Only Super Admin can delete admins");
  if (!confirm("Delete this admin permanently?")) return;
  await deleteDoc(doc(db, "admins", adminId));
  alert("✅ Deleted");
  loadAdmins();
  loadRoles();
}

// -------------------- Roles & Permissions --------------------
async function loadRoles() {
  const tableBody = document.querySelector("#rolesTable tbody");
  tableBody.innerHTML = "";
  const snap = await getDocs(collection(db, "admins"));
  snap.forEach(docu => {
    const a = docu.data();
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${a.email}</td>
      <td><select class="role-select" data-id="${docu.id}" ${currentRole !== "Super Admin" ? "disabled" : ""}>
        <option value="Super Admin" ${a.role === "Super Admin" ? "selected" : ""}>Super Admin</option>
        <option value="Editor" ${a.role === "Editor" ? "selected" : ""}>Editor</option>
        <option value="Moderator" ${a.role === "Moderator" ? "selected" : ""}>Moderator</option>
      </select></td>
      <td><button class="updateRoleBtn" data-id="${docu.id}" ${currentRole !== "Super Admin" ? "style='display:none;'" : ""}>Update</button></td>`;
    tableBody.appendChild(row);
  });

  document.querySelectorAll(".updateRoleBtn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const role = document.querySelector(`.role-select[data-id='${btn.dataset.id}']`).value;
      await updateDoc(doc(db, "admins", btn.dataset.id), { role });
      alert("✅ Role updated");
      loadRoles();
    });
  });
}

// -------------------- Login Activity --------------------
async function logLogin(user) {
  const logRef = doc(collection(db, "adminLogins"));
  await setDoc(logRef, {
    uid: user.uid,
    email: user.email,
    loginTime: new Date().toISOString()
  });
}

async function loadLoginActivity() {
  const tableBody = document.querySelector("#loginTable tbody");
  tableBody.innerHTML = "";
  const snap = await getDocs(query(collection(db, "adminLogins"), orderBy("loginTime", "desc"), limit(50)));
  snap.forEach(docu => {
    const data = docu.data();
    const row = document.createElement("tr");
    row.innerHTML = `<td>${data.email}</td><td>${new Date(data.loginTime).toLocaleString()}</td>`;
    tableBody.appendChild(row);
  });
}
