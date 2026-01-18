import { auth, db } from "./firebase.js";
import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  ref,
  get
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Check if user is logged in
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const uid = user.uid;
  const userRef = ref(db, "users/" + uid);

  get(userRef).then((snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      showBirthdayMessage(data.name, data.dob);
    }
  });
});

// Birthday logic
function showBirthdayMessage(name, dob) {
  const today = new Date();

  // dob format: YYYY-MM-DD
  const parts = dob.split("-");
  const birthDay = Number(parts[2]);
  const birthMonth = Number(parts[1]);

  const todayDay = today.getDate();
  const todayMonth = today.getMonth() + 1;

  // 🎉 BIRTHDAY CHECK
  if (todayDay === birthDay && todayMonth === birthMonth) {
    document.getElementById("message").innerText =
      `🎉 Happy Birthday, ${name}!`;

    fetchQuote();   // ✅ THIS WAS MISSING
    return;
  }

  // ⏳ DAYS LEFT
  const nextBirthday = new Date(
    today.getFullYear(),
    birthMonth - 1,
    birthDay
  );

  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  const daysLeft = Math.ceil(
    (nextBirthday - today) / (1000 * 60 * 60 * 24)
  );

  document.getElementById("message").innerText =
    `${daysLeft} days left until your birthday`;
}


// Fetch random quote
function fetchQuote() {
  fetch("https://zenquotes.io/api/random")
    .then(res => res.json())
    .then(data => {
      document.getElementById("quote").innerText =
        `"${data[0].q}" — ${data[0].a}`;
    })
    .catch(() => {
      document.getElementById("quote").innerText =
        "Have a wonderful birthday!";
    });
}


// Logout
window.logout = function () {
  signOut(auth).then(() => {
    window.location.href = "login.html";
  });
};
