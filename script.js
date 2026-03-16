document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Prevent the form from refreshing the page
    event.preventDefault();

    // Get field values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    // Task 2: Validation check
    if (!firstName || !lastName || !email || !phone || !message) {
        alert("Field Value need to be filled up");
        return;
    }

    // Task 2: Print values to console
    console.log("--- Form Submission ---");
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Message:", message);
    
    alert("Form submitted successfully! Check the console for data.");
});
