"use strict";
var student1 = {
    firstName: "Caleb",
    lastName: "Siaw Darfour",
    age: 33,
    location: "Ashongman"
};
var student2 = {
    firstName: "Shane-Peter",
    lastName: "Sayinga",
    age: 6,
    location: "Tema",
};
// Create the table and its header
var studentsList = [student1, student2];
// Create a header row
var table = document.createElement("table");
var headerRow = document.createElement("tr");
var nameHeader = document.createElement("th");
nameHeader.textContent = "First Name";
var locationHeader = document.createElement("th");
locationHeader.textContent = "Location";
//Append headers to the header row
headerRow.appendChild(nameHeader);
headerRow.appendChild(locationHeader);
// Append the header row to the table
table.appendChild(headerRow);
// Loop through the student list and create rows
studentsList.forEach(function (student) {
    var row = document.createElement("tr");
    var nameCell = document.createElement("td");
    nameCell.textContent = student.firstName;
    var locationCell = document.createElement("td");
    locationCell.textContent = student.location;
    row.appendChild(nameCell);
    row.appendChild(locationCell);
    table.appendChild(row);
});
// Append the table to the document body
document.body.appendChild(table);
