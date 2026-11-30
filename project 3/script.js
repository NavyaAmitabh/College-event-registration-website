document.getElementById("regForm").addEventListener("submit", function(event) {
  
    event.preventDefault();

    // Grab values from inputs
    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const course = document.getElementById("course").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const errorMsg = document.getElementById("errorMsg");
    const successMsg = document.getElementById("successMsg");

    errorMsg.textContent = "";
    successMsg.textContent = "";

    if (!/^\d{10}$/.test(mobile)) {
        errorMsg.textContent = "Please enter a valid 10-digit mobile number.";
        return;
    }

    if (password.length < 6) {
        errorMsg.textContent = "Password must be at least 6 characters long.";
        return;
    }

    // Password Match Validation
    if (password !== confirmPassword) {
        errorMsg.textContent = "Passwords do not match!";
        return;
    }

    // If all checks pass, show success message
    successMsg.textContent = `Registration successful! Welcome, ${name} (${course}).`;

    // Clear the form fields
    document.getElementById("regForm").reset();
});