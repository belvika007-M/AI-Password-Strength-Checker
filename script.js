
// Get HTML elements
const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength");
const progressBar = document.getElementById("progress");
const analysisList = document.getElementById("analysis");
const suggestionBox = document.getElementById("suggestion");
const toggleButton = document.getElementById("togglePassword");

// Show or hide password
toggleButton.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show";
    }

});

// Analyse password whenever user types
passwordInput.addEventListener("input", checkPassword);

function checkPassword() {

    const password = passwordInput.value;

    // Reset when empty
    if (password.length === 0) {

        strengthText.textContent = "Not Checked";
        progressBar.style.width = "0%";
        analysisList.innerHTML =
            "<li>Enter a password to begin analysis.</li>";
        suggestionBox.textContent = "";

        return;
    }

    let score = 0;
    let checks = [];

    // Check password length
    const lengthCheck = password.length >= 8;

    checks.push([
        lengthCheck,
        "At least 8 characters"
    ]);

    if (lengthCheck) score++;

    // Check uppercase letters
    const upperCheck = /[A-Z]/.test(password);

    checks.push([
        upperCheck,
        "Contains uppercase letters"
    ]);

    if (upperCheck) score++;

    // Check lowercase letters
    const lowerCheck = /[a-z]/.test(password);

    checks.push([
        lowerCheck,
        "Contains lowercase letters"
    ]);

    if (lowerCheck) score++;

    // Check numbers
    const numberCheck = /[0-9]/.test(password);

    checks.push([
        numberCheck,
        "Contains numbers"
    ]);

    if (numberCheck) score++;

    // Check special characters
    const specialCheck = /[^A-Za-z0-9]/.test(password);

    checks.push([
        specialCheck,
        "Contains special characters"
    ]);

    if (specialCheck) score++;

    // Check common passwords
    const commonPasswords = [
        "password",
        "password123",
        "12345678",
        "qwerty123",
        "admin123",
        "welcome123"
    ];

    const commonCheck = !commonPasswords.includes(
        password.toLowerCase()
    );

    checks.push([
        commonCheck,
        "Avoids common passwords"
    ]);

    // Display analysis
    analysisList.innerHTML = "";

    checks.forEach(function (check) {

        const item = document.createElement("li");

        item.textContent =
            (check[0] ? "✓ " : "✗ ") + check[1];

        analysisList.appendChild(item);

    // Intelligent password strength estimation
    const estimate = zxcvbn(password);

    let strength = "";
    let percentage = 0;
    let suggestion = "";

    switch (estimate.score) {

        case 0:
        case 1:
            strength = "Weak";
            percentage = 25;
            break;

        case 2:
            strength = "Medium";
            percentage = 50;
            break;

        case 3:
            strength = "Strong";
            percentage = 75;
            break;

        case 4:
            strength = "Very Strong";
            percentage = 100;
            break;
    }

    // Get suggestions from the estimator
    if (estimate.feedback.suggestions.length > 0) {

        suggestion = estimate.feedback.suggestions.join(" ");

    } else if (estimate.feedback.warning) {

        suggestion = estimate.feedback.warning;

    } else {

        suggestion = "Good password pattern. Keep it unique and private.";

    }

    // Update website
    strengthText.textContent = strength;

    progressBar.style.width = percentage + "%";

    suggestionBox.textContent = suggestion;

    });

    
    
    
    

    

    
    
    

    

    
    
    

    

    
    
    

    

    
    
    

    

    
    
    

    

    
    

    

    
    

}
