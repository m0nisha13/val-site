function unlock() {
  const entered = document.getElementById("pass").value;
  const correct = "25102025"; 

  if (entered === correct) {
    window.location.href = "ask.html";
  } else {
    // Go to angry page instead of showing error
    window.location.href = "angry.html";
  }
}


// Moving NO button
const noBtn = document.getElementById("noBtn");

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });
}

function yes() {
  window.location.href = "plan.html";
}
