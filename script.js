/* ===============================
   CTA MOBILE NUMBER VALIDATION
================================ */
const applyBtn = document.querySelector(".cta button");
const phoneInput = document.querySelector(".cta input");

applyBtn.addEventListener("click", () => {
  const phone = phoneInput.value.trim();

  if (phone === "") {
    alert("Please enter your mobile number");
    return;
  }

  if (!/^[0-9]{10,12}$/.test(phone)) {
    alert("Please enter a valid mobile number");
    return;
  }

  alert("Download link has been sent to your number!");
  phoneInput.value = "";
});

/* ===============================
   DOWNLOAD BUTTONS
================================ */
document.querySelectorAll(".store-buttons button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Redirecting to app store...");
  });
});

/* ===============================
   SMOOTH SCROLL NAVBAR
================================ */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetText = link.innerText.toLowerCase();

    if (targetText.includes("how")) {
      document.querySelector(".how").scrollIntoView({ behavior: "smooth" });
    }
    if (targetText.includes("benefits")) {
      document.querySelector(".benefits").scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ===============================
   SCROLL FADE ANIMATION
================================ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll("section").forEach(sec => {
  sec.classList.add("hidden");
  observer.observe(sec);
});