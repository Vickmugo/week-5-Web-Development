// ========================
// Part 1: Variables & Conditionals
// ========================
let age = 20;
let isStudent = true;

// Simple conditional check
if (age >= 18 && isStudent) {
  console.log("You are an adult student.");
} else {
  console.log("Condition not met.");
}

// ========================
// Part 2: Custom Functions
// ========================

// Function 1: Change greeting text
function changeGreeting() {
  document.getElementById("greeting").textContent = "You clicked the button! Welcome!";
}

// Function 2: Display user input
function displayInput() {
  let input = document.getElementById("userInput").value;
  document.getElementById("displayName").textContent = "Hello, " + input + "!";
}

// ========================
// Part 3: Loops
// ========================

// Loop 1: For loop example
function showLoopResults() {
  let text = "Counting (for loop): ";
  for (let i = 1; i <= 5; i++) {
    text += i + " ";
  }

  // Loop 2: While loop example
  let count = 1;
  text += "| Counting (while loop): ";
  while (count <= 5) {
    text += count + " ";
    count++;
  }

  document.getElementById("loopResult").textContent = text;
}

// ========================
// Part 4: DOM Interactions
// ========================
// 1. Change text content when button is clicked
document.getElementById("changeTextBtn").addEventListener("click", changeGreeting);

// 2. Display loop results
document.getElementById("showLoopsBtn").addEventListener("click", showLoopResults);

// 3. Display user input
document.getElementById("displayInputBtn").addEventListener("click", displayInput);
