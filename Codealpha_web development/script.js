// DOM Elements
const form = document.getElementById('ageForm');
const daySelect = document.getElementById('day');
const monthSelect = document.getElementById('month');
const yearSelect = document.getElementById('year');
const resultDiv = document.getElementById('result');

// Function to calculate age
function calculateAge(birthDay, birthMonth, birthYear) {
    const today = new Date();
    const birthDate = new Date(birthYear, birthMonth, birthDay);

    // Check for invalid date (e.g., Feb 30)
    if (birthDate.getDate() !== birthDay || birthDate.getMonth() !== birthMonth || birthDate.getFullYear() !== birthYear) {
        return { error: 'Invalid date. Please check your inputs.' };
    }

    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();

    // Adjust for negative days
    if (ageDays < 0) {
        ageMonths--;
        const daysInPrevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        ageDays += daysInPrevMonth;
    }

    // Adjust for negative months
    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }

    return { years: ageYears, months: ageMonths, days: ageDays };
}

// Event Listener for Form Submission
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page reload

    const day = parseInt(daySelect.value);
    const month = parseInt(monthSelect.value);
    const year = parseInt(yearSelect.value);

    if (!day || !month || !year) {
        resultDiv.textContent = 'Please fill in all fields.';
        resultDiv.style.display = 'block';
        return;
    }

    const age = calculateAge(day, month, year);

    if (age.error) {
        resultDiv.textContent = age.error;
    } else {
        resultDiv.textContent = `You are ${age.years} years, ${age.months} months, and ${age.days} days old.`;
    }

    resultDiv.style.display = 'block';
});