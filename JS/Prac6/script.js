const input = document.getElementById('input-text');
const processBtn = document.getElementById('process-btn');
const resultsSection = document.getElementById('results-section');
const vowelCountSpan = document.getElementById('vowel-count');
const reversedSpan = document.getElementById('reversed-text');
const emailStatusSpan = document.getElementById('email-status');

processBtn.onclick = function () {
    let text = input.value.trim();
    if (!text) {
        resultsSection.style.display = 'none';
        return;
    }

    // 1. Vowel Count (using match & regex)
    let vowelMatches = text.match(/[aeiouAEIOU]/g);
    let vowelCount = vowelMatches ? vowelMatches.length : 0;
    vowelCountSpan.textContent = vowelCount;

    // 2. Reverse Paragraph (split, reverse, join)
    let reversed = text.split('').reverse().join('');
    reversedSpan.textContent = reversed;

    // 3. Email Regex Validation (find first email in string)
    // Simple demo regex, not production-grade!
    let emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) {
        // Validate if the found string matches basic email pattern
        let isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailMatch[0]);
        emailStatusSpan.textContent = isValid ? `Valid email: ${emailMatch[0]}` : "Found email is invalid";
    } else {
        emailStatusSpan.textContent = "No email found in input";
    }

    resultsSection.style.display = 'block';
};
