// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...

// 1. Update student names using .map()
// - Create a new array with student names in uppercase
// - Display original and updated names in the HTML
// - Style the text with CSS
// - Use the provided HTML structure
// - Use the provided CSS styles

const originalNamesElement = document.getElementById("original-names");
const updatedNamesElement = document.getElementById("updated-names");

const studentNames = students.map(student => student.name);
const namesUpper = students.map(student => student.name.toUpperCase());

originalNamesElement.style.fontSize = "1rem";
updatedNamesElement.style.fontSize = "1rem";

originalNamesElement.style.color = "blue";
updatedNamesElement.style.color = "green";

originalNamesElement.style.fontWeight = "bold";
updatedNamesElement.style.fontWeight = "bold";

originalNamesElement.textContent = studentNames.join(" ");
updatedNamesElement.textContent = namesUpper.join(" ");

