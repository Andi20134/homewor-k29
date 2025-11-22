document.addEventListener('DOMContentLoaded', () => {
    const generateButton = document.getElementById('generateButton');
    const randomNumberDisplay = document.getElementById('randomNumberDisplay');

    generateButton.addEventListener('click', () => {
        // Generate a random number between 1 and 100 (inclusive)
        // Math.random() returns a float between 0 (inclusive) and 1 (exclusive)
        // Multiply by (max - min + 1) to get the desired range
        // Use Math.floor() to get an integer
        const min = 1;
        const max = 100;
        const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        randomNumberDisplay.textContent = randomNumber;
    });
});