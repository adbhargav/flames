import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  orderBy,
  query,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// --- Your Firebase Config ---
const firebaseConfig = {
  apiKey: "AIzaSyCfyTH5XtpobDo3ihmZKVdRRk-yBnG65TQ",
  authDomain: "flames-52fe5.firebaseapp.com",
  projectId: "flames-52fe5",
  storageBucket: "flames-52fe5.firebasestorage.app",
  messagingSenderId: "104982073999",
  appId: "1:104982073999:web:00f182c168dcbca93456fa",
  measurementId: "G-59C4Y04ET7",
};

// --- Initialize Firebase ---
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const loginBox = document.getElementById("login-box");
const dashboard = document.getElementById("dashboard");
const resultsTable = document.getElementById("resultsTable");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("adminEmail").value;
  const password = document.getElementById("adminPassword").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful!");
  } catch (error) {
    alert("Login failed: " + error.message);
  }
});

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  alert("Logged out");
});

// --- Watch login state ---
onAuthStateChanged(auth, (user) => {
  if (user) {
    loginBox.style.display = "none";
    dashboard.style.display = "block";
    loadResults();
  } else {
    loginBox.style.display = "block";
    dashboard.style.display = "none";
  }
});

// --- Load results ---
async function loadResults() {
  const q = query(collection(db, "flamesResults"), orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  let html = `<table border="1" style="width:100%; color:white; text-align:center; border-collapse:collapse;">
                <tr><th>Name 1</th><th>Name 2</th><th>Result</th><th>Time</th></tr>`;
  querySnapshot.forEach((doc) => {
    const d = doc.data();
    const date = d.createdAt ? d.createdAt.toDate().toLocaleString() : "—";
    html += `<tr>
               <td>${d.name1}</td>
               <td>${d.name2}</td>
               <td>${d.result}</td>
               <td>${date}</td>
             </tr>`;
  });
  html += `</table>`;
  resultsTable.innerHTML = html;
}
