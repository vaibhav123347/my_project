// ===============================
// 🔤 TYPING EFFECT
// ===============================
let text = "Cyber Security Student";
let i = 0;

function typingEffect() {
  let element = document.getElementById("typing");
  if (element) {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typingEffect, 80);
    }
  }
}




// ===============================
// 🕒 LIVE CLOCK
// ===============================
function updateClock() {
  let now = new Date();
  let time = now.toLocaleTimeString();
  let clock = document.getElementById("clock");

  if (clock) {
    clock.innerHTML = "🕒 " + time;
  }
}

updateClock();
setInterval(updateClock, 1000);

// ===============================
// 💀 MATRIX BACKGROUND
// ===============================
let canvas = document.getElementById("matrix");

if (canvas) {
  let ctx = canvas.getContext("2d");

  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;

  let letters = "01".split("");
  let fontSize = 14;
  let columns = canvas.width / fontSize;

  let drops = [];
  for (let x = 0; x < columns; x++) drops[x] = 1;

  function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff9f";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      let text = letters[Math.floor(Math.random() * letters.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i]++;
    }
  }

  setInterval(draw, 33);
}



// ===============================
// ⬆️ SCROLL TO TOP
// ===============================
window.onscroll = function () {
  let btn = document.getElementById("topBtn");
  if (btn) {
    btn.style.display = window.scrollY > 200 ? "block" : "none";
  }
};

function topFunction() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ===============================
// 📩 FORM VALIDATION
// ===============================
function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name === "") {
    alert("Please enter your name");
    return false;
  }

  if (email === "" || !email.includes("@")) {
    alert("Enter valid email");
    return false;
  }

  if (message === "") {
    alert("Please enter message");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}

// ===============================
// 🚀 RUN ON LOAD
// ===============================
window.onload = function () {
  typingEffect();
  terminalEffect();
};