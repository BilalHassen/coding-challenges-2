// Main JavaScript file for coding challenges
// Import and run individual challenge files here

// Example challenge runner function
function runChallenge() {
    const output = document.getElementById('output');
    output.textContent = 'Challenge runner ready!\n\nAdd your challenge files and import them here.';
    
    // Example: Uncomment to run a challenge
    // import('./challenges/challenge1.js').then(module => {
    //     module.run();
    // });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Coding Challenges loaded!');
});

