document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("fresherForm");
  const modal = document.getElementById("successModal");
  const closeBtn = document.querySelector(".close");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent form reload

    // Collect form data
    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      dob: document.getElementById("dob").value,
      gender: document.getElementById("gender").value,
      address: document.getElementById("address").value,
      college: document.getElementById("college").value,
      degree: document.getElementById("degree").value,
      dept: document.getElementById("dept").value,
      year: document.getElementById("year").value,
      github: document.getElementById("github").value,
      linkedin: document.getElementById("linkedin").value,
      intro: document.getElementById("intro").value,
    };

    // Save in local storage
    localStorage.setItem("fresherFormData", JSON.stringify(formData));

    // ✅ Show success modal
    modal.style.display = "flex";

    // Reset form
    form.reset();
  });

  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close modal when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
