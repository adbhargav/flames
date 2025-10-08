import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
  query,
  orderBy,
  limit,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// --- 🔥 Your Firebase Config ---
const firebaseConfig = {
  apiKey: "AIzaSyCfyTH5XtpobDo3ihmZKVdRRk-yBnG65TQ",
  authDomain: "flames-52fe5.firebaseapp.com",
  projectId: "flames-52fe5",
  storageBucket: "flames-52fe5.firebasestorage.app",
  messagingSenderId: "104982073999",
  appId: "1:104982073999:web:00f182c168dcbca93456fa",
  measurementId: "G-59C4Y04ET7",
};

// --- 🔥 Initialize Firebase ---
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- 💖 FLAMES Logic ---
function getFlamesResult(name1, name2) {
  name1 = name1.toLowerCase().replace(/\s/g, "");
  name2 = name2.toLowerCase().replace(/\s/g, "");

  for (let char of name1) {
    if (name2.includes(char)) {
      name1 = name1.replace(char, "");
      name2 = name2.replace(char, "");
    }
  }

  const count = name1.length + name2.length;
  let flames = ["Friends", "Lovers", "Affection", "Marriage", "Enemies", "Siblings"];
  let index = 0;

  while (flames.length > 1) {
    index = (index + count - 1) % flames.length;
    flames.splice(index, 1);
  }

  return flames[0];
}

// --- 💾 Save result to Firestore ---
async function saveResult(name1, name2, result) {
  try {
    await addDoc(collection(db, "flamesResults"), {
      name1,
      name2,
      result,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.error("Error saving result:", err);
  }
}

// --- 📜 Load last 5 results ---
async function loadHistory() {
  const q = query(collection(db, "flamesResults"), orderBy("createdAt", "desc"), limit(5));
  const querySnapshot = await getDocs(q);
  let historyHTML = "<h3>Recent Matches 💕</h3>";

  querySnapshot.forEach((doc) => {
    const data = doc.data();
    if (data.name1 && data.name2 && data.result) {
      historyHTML += `<p>${data.name1} ❤️ ${data.name2} → <b>${data.result}</b></p>`;
    }
  });

  document.getElementById("history").innerHTML = historyHTML;
}

// --- ⚙️ Event Listener ---
document.getElementById("calculate").addEventListener("click", async () => {
  const name1 = document.getElementById("name1").value.trim();
  const name2 = document.getElementById("name2").value.trim();

  if (!name1 || !name2) {
    alert("Please enter both names!");
    return;
  }

  const result = getFlamesResult(name1, name2);
  document.getElementById("result").innerHTML = `💞 Result: <b>${result}</b>`;

  await saveResult(name1, name2, result);
  await loadHistory();
});

// Load history on startup
loadHistory();
