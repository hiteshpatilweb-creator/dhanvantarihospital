// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("con");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Stop page refresh

    // Get form values
    const name = form.querySelector('input[type="text"]').value.trim();
    const mobile = document.getElementById("number").value.trim();
    const dateTime = form.querySelector('input[type="datetime-local"]').value;
    const doctor = document.getElementById("doctor").value;

    // Validation check
    if (name === "" || mobile === "" || dateTime === "" || doctor === "") {
      alert("❌ Please fill all the fields before booking appointment!");
      return;
    }

    // Success alert
    alert(
      `✅ Appointment Booked Successfully!\n\nName: ${name}\nMobile: ${mobile}\nDoctor: ${doctor}`
    );

    // Optional: reset form after success
    form.reset();
  });
});
