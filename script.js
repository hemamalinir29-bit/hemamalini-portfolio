document.addEventListener("DOMContentLoaded", function () {
  // 1. Smooth Scrolling Navigation
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // 2. Contact Form Elements
  const contactForm = document.getElementById("contactForm");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const responseMessage = document.getElementById("response");

  // 3. Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      // Validate fields
      if (!name || !email || !message) {
        responseMessage.textContent = "Please fill in all fields.";

        responseMessage.style.color = "red";
        return;
      }

      // Validate email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        responseMessage.textContent = "Please enter a valid email address.";

        responseMessage.style.color = "red";
        return;
      }

      // Disable submit button
      const submitButton = contactForm.querySelector('button[type="submit"]');

      submitButton.disabled = true;
      submitButton.textContent = "Sending...";

      responseMessage.textContent = "Sending your message...";
      responseMessage.style.color = "#38bdf8";

      try {
        // Send data to Node.js backend
        const result = await fetch("/api/contact", {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
          }),
        });

        const data = await result.json();

        if (!result.ok) {
          throw new Error(data.message || "Message sending failed.");
        }

        // Success message
        responseMessage.textContent =
          "✓ Your message has been sent successfully!";

        responseMessage.style.color = "#22c55e";

        // Clear form
        contactForm.reset();
      } catch (error) {
        console.error("Contact Form Error:", error);

        responseMessage.textContent = "Error: " + error.message;

        responseMessage.style.color = "red";
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
      }
    });
  }

  // 4. Console Message
  console.log("Hemamalini Portfolio Website Loaded Successfully!");
});
