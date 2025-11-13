const form = document.getElementById('gym-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const phoneInput = document.getElementById('phone');
const membershipSelect = document.getElementById('membership');
const successMsg = document.getElementById('success-msg');

// Validation functions
function validateName(name) {
    return /^[a-zA-Z ]{2,}$/.test(name);
}
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validateAge(age) {
    let ageNum = parseInt(age, 10);
    return ageNum >= 18 && ageNum <= 99;
}
function validatePhone(phone) {
    return /^[6-9][0-9]{9}$/.test(phone);
}
function validateMembership(membership) {
    return membership !== "";
}

// Live validation
nameInput.onblur = function() {
    handleFeedback("name", validateName(nameInput.value), "Enter valid name");
};
emailInput.onblur = function() {
    handleFeedback("email", validateEmail(emailInput.value), "Enter valid email");
};
ageInput.onblur = function() {
    handleFeedback("age", validateAge(ageInput.value), "Must be 18-99");
};
phoneInput.onblur = function() {
    handleFeedback("phone", validatePhone(phoneInput.value), "Enter 10-digit valid mobile");
};
membershipSelect.onchange = function() {
    handleFeedback("membership", validateMembership(membershipSelect.value), "Choose membership");
};

function handleFeedback(field, isValid, errMsg) {
    let elt = document.getElementById(field + "-feedback");
    if (isValid) {
        elt.textContent = "✓";
        elt.className = "feedback valid";
    } else {
        elt.textContent = errMsg;
        elt.className = "feedback invalid";
    }
}

// Form submit
form.onsubmit = function(e) {
    e.preventDefault();
    let valid =
        validateName(nameInput.value) &&
        validateEmail(emailInput.value) &&
        validateAge(ageInput.value) &&
        validatePhone(phoneInput.value) &&
        validateMembership(membershipSelect.value);

    // Show feedback for each field
    handleFeedback("name", validateName(nameInput.value), "Enter valid name");
    handleFeedback("email", validateEmail(emailInput.value), "Enter valid email");
    handleFeedback("age", validateAge(ageInput.value), "Must be 18-99");
    handleFeedback("phone", validatePhone(phoneInput.value), "Enter 10-digit valid mobile");
    handleFeedback("membership", validateMembership(membershipSelect.value), "Choose membership");

    if (valid) {
        successMsg.style.display = "block";
        form.reset();
        setTimeout(() => { successMsg.style.display = "none"; }, 2500);
    } else {
        successMsg.style.display = "none";
    }
};
