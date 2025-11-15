# Coding Challenges

A collection of coding challenges and solutions.

## Structure

- `index.html` - Main HTML file
- `main.js` - Main JavaScript file that runs challenges
- `challenges/` - Directory for individual challenge files (create as needed)

## Usage

1. Open `index.html` in a browser
2. Create new challenge files in the `challenges/` directory
3. Import and run them from `main.js`

## Adding a New Challenge

1. Create a new JS file in the `challenges/` directory (e.g., `challenge1.js`)
2. Export a `run()` function from your challenge file
3. Import and call it from `main.js`

Example challenge file:
```javascript
export function run() {
    const output = document.getElementById('output');
    output.textContent = 'Challenge 1 output here!';
}
```

