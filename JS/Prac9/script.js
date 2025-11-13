const themeToggle = document.getElementById('theme-toggle');
const resetBtn = document.getElementById('reset-theme');

// Main function to set theme
function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark');
        themeToggle.textContent = "Switch to Light Mode";
    } else {
        document.body.classList.remove('dark');
        themeToggle.textContent = "Switch to Dark Mode";
    }
    localStorage.setItem('theme', theme);
}

// On load, apply user's saved theme if available
window.onload = function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        setTheme('light');
    }
};

// Toggle button event
themeToggle.onclick = function() {
    const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
    setTheme(currentTheme === 'light' ? 'dark' : 'light');
};

// Reset to default (light)
resetBtn.onclick = function() {
    localStorage.removeItem('theme');
    setTheme('light');
};
