const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("formStatus");
  status.textContent = "Sending…";

  // Simple mailto-based fallback (no backend required).
  const data = new FormData(e.target);
  const subject = encodeURIComponent(`Charter Booking Request: ${data.get("trip")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\n` +
    `Contact: ${data.get("contact")}\n` +
    `Trip: ${data.get("trip")}\n` +
    `Preferred Date: ${data.get("date") || "N/A"}\n` +
    `Group Size: ${data.get("groupSize") || "N/A"}\n\n` +
    `Notes:\n${data.get("notes") || ""}\n`
  );

  // Replace with your booking email
  const to = "bookings@example.com";
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  status.textContent = "Opening your email app to send the request…";
});