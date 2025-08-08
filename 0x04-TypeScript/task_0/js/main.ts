interface Student {
    firstName: string;
    lastName: string;
    age: number;
    location: string;
}

const student1: Student = {
    firstName: "Caleb",
    lastName: "Siaw Darfour",
    age: 33,
    location: "Ashongman"
};

const student2: Student = {
    firstName: "Shane-Peter",
    lastName: "Sayinga",
    age: 6,
    location: "Tema",
};

// Create the table and its header
const studentsList: Student[] = [student1, student2];

// Create a header row
const table = document.createElement("table");

const headerRow = document.createElement("tr");

const nameHeader = document.createElement("th");
nameHeader.textContent = "First Name";
const locationHeader = document.createElement("th");
locationHeader.textContent = "Location";

//Append headers to the header row
headerRow.appendChild(nameHeader);
headerRow.appendChild(locationHeader);

// Append the header row to the table
table.appendChild(headerRow);

// Loop through the student list and create rows
studentsList.forEach((student) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = student.firstName;

    const locationCell = document.createElement("td");
    locationCell.textContent = student.location;

    row.appendChild(nameCell);
    row.appendChild(locationCell);
    table.appendChild(row);
});

// Append the table to the document body
document.body.appendChild(table);
