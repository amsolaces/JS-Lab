// Array to hold history objects
const resultsHistory = [];

// Function Declaration: Reverse number
function reverseNumber(num) {
    try {
        if (typeof num !== "number" || isNaN(num)) throw "Input is not a valid number";
        let reversed = parseInt(num.toString().split('').reverse().join(''));
        return reversed;
    } catch (e) {
        return null;
    }
}

// Function Expression: Palindrome check
const isPalindrome = function(num) {
    try {
        if (typeof num !== "number" || isNaN(num)) throw "Input is not a valid number";
        return num === reverseNumber(num);
    } catch (e) {
        return false;
    }
};

// Arrow Function: add to history
const addResultToHistory = (num, reversed, palindrome) => {
    resultsHistory.push({number:num, reversed, palindrome});
    renderHistory();
};

// Arrow Function: render history table
const renderHistory = () => {
    const table = document.getElementById('historyTable');
    // Keep only header row
    table.innerHTML = `
        <tr>
            <th>Number</th>
            <th>Reversed</th>
            <th>Palindrome?</th>
        </tr>`;
    resultsHistory.forEach(obj => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${obj.number}</td>
            <td>${obj.reversed}</td>
            <td>${obj.palindrome ? "Yes" : "No"}</td>
        `;
        table.appendChild(tr);
    });
};

// Main check handler
function handlePalindromeCheck() {
    try {
        let input = document.getElementById('numberInput').value.trim();
        let num = parseInt(input);
        if (isNaN(num) || input === "") throw "Please enter a valid integer.";
        let reversed = reverseNumber(num);
        let palindrome = isPalindrome(num);
        document.getElementById("result").textContent = palindrome
            ? `Yes, ${num} is a palindrome!`
            : `No, ${num} is not a palindrome. Reversed: ${reversed}`;
        addResultToHistory(num, reversed, palindrome);
    } catch (error) {
        document.getElementById("result").textContent = error;
    }
}

// Example default check (with arrays & objects)
let sampleNumbers = [121, 456, 1441, 202, 685];
sampleNumbers.forEach(n => {
    let rev = reverseNumber(n);
    let pal = isPalindrome(n);
    addResultToHistory(n, rev, pal);
});
