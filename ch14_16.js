//     Chapter 14-16 = Alerts | Javascript

//    Maths expressions

//   Question 1

let studentNamesLiteral = [];

//   Question 2

let studentNamesObject = new Array();

//   Question 3

let stringArray = ["apple", "banana", "cherry"];

//   Question 4

let numberArray = [1, 2, 3, 4, 5];

//   Question 5

let booleanArray = [true, false, true];

//   Question 6

let mixedArray = ["text", 10, true, null];  

//   Question 7

// Declare and Initialize an array with educational qualifications
const qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// Display the listed qualifications
document.write("Qualifications:");
qualifications.forEach((qualification, index) => {
    document.write(`<p>${index + 1}) ${qualification}</p>`);
});

//   Question 8

// 8. Write a program to store 3 student names in an array. Take another array to store score of these three students.
// Assume that total marks are 500 for each student, display the scores & percentages of students like:

const studentNames = ["Michael", "John", "Tony"];
const studentScores = [320, 230, 480];
const totalMarks = 500;

for (let i = 0; i < studentNames.length; i++) {
  const name = studentNames[i];
  const score = studentScores[i];
  const percentage = (score / totalMarks) * 100;
document.write(`<p>Score of ${name} is ${score}. Percentage: ${percentage}%<p>`);
}

//   Question 9

var colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
document.write("Initial Array: " + colors + "<br>");

var colorToAddStart = prompt("Enter a color to add to the beginning:");
colors.unshift(colorToAddStart);
document.write("Array after adding to beginning: " + colors + "<br>");

var colorToAddEnd = prompt("Enter a color to add to the end:");
colors.push(colorToAddEnd);
document.write("Array after adding to end: " + colors + "<br>");

colors.unshift("Orange", "Pink");
document.write("Array after adding two more to beginning: " + colors + "<br>");

colors.shift();
document.write("Array after deleting first color: " + colors + "<br>");

colors.pop();
document.write("Array after deleting last color: " + colors + "<br>");

var indexToAdd = parseInt(prompt("Enter the index where you want to add a color:"));
var colorToInsert = prompt("Enter the color name to add:");
colors.splice(indexToAdd, 0, colorToInsert);
document.write("Array after adding color at desired index: " + colors + "<br>");

var indexToDelete = parseInt(prompt("Enter the index from where you want to delete color(s):"));
var numberOfColorsToDelete = parseInt(prompt("Enter the number of colors to delete:"));
colors.splice(indexToDelete, numberOfColorsToDelete);
document.write("Array after deleting color(s) from desired index: " + colors + "<br>");

//   Question 10

function sortScores(scores) {
  scores.sort(function(a, b) {
    return a - b;
  });
  return scores;
}

const scoresOfStudents = [320, 230, 480, 20];
const orderedScores = sortScores(scoresOfStudents);
document.write("<p>Scores of Students</p>", scoresOfStudents);
document.write("<p>Ordered Scores of Students:</p>", orderedScores);

//   Question 11

function selectCities(citiesList) {
  const selectedCities = [];
  selectedCities.push(citiesList[2]); // Islamabad
  selectedCities.push(citiesList[3]); // Quetta
  return selectedCities;
}

const citiesList = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
const selectedCities = selectCities(citiesList);
document.write("<p>Cities list:</p>", citiesList);
document.write("<p>Selected cities list:</p>", selectedCities);

//   Question 12

function createStringFromArray(arr) {
  return arr.join(" ");
}

const arr = ["This", "is", "my", "cat"];
const resultString = createStringFromArray(arr);
document.write("<p>Array:</p>", arr);
document.write("<p>String:</p>", resultString);

//   Question 13

// Create a new array to store devices (FIFO)
const devices = [];

// Store values (devices) one by one
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");
devices.push("Monitor");

// Access values in the order they were stored (FIFO)
document.write("<h3>Devices:</h3>");
document.write("Keyboard,");
document.write("Mouse,");
document.write("Printer");
document.write("Monitor");
document.write("<p>Out:</p>", devices.shift()); // Outputs: Out: keyboard
document.write("<p>Out:</p>", devices.shift()); // Outputs: Out: mouse
document.write("<p>Out:</p>", devices.shift()); // Outputs: Out: printer
document.write("<p>Out:</p>", devices.shift()); // Outputs: Out: monitor

//   Question 14

// Create a new array to act as a stack
const Devices = [];

// Store values one by one (Last In) using push()
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");
devices.push("Monitor");

// Access values in reverse order (First Out) using pop()
document.write("<h3>Devices:</h3>");
document.write("Monitor,");
document.write("Printer,");
document.write("Mouse,");
document.write("Keyboard");
document.write("<p>Out:</p>");
document.write(devices.pop()); // monitor
document.write("<p>Out:</p>");
document.write(devices.pop()); // printer
document.write("<p>Out:</p>");
document.write(devices.pop()); // mouse
document.write("<p>Out:</p>");
document.write(devices.pop()); // keyboard

//   Question 15

// Store phone manufacturers in an array
const manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// Start the select element
document.write('<p><select id="phoneManufacturers"></p>');

// Loop through the array and create option elements
for (let i = 0; i < manufacturers.length; i++) {
  document.write('<option value="' + manufacturers[i].toLowerCase() + '">' + manufacturers[i] + '</option>');
}

// Close the select element
document.write('</select>');