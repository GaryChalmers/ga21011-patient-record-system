const patient1 = {
    patientId: "P001",
    firstName: "Isla",
    lastName: "Duncan"
};

const patient2 = {
    patientId: "P002",
    firstName: "Erin",
    lastName: "Jones"
};

const patients = [patient1, patient2];
let nextPatientNumber = 101;

console.log(patients.length);

const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const addPatientButton = document.getElementById("addPatientButton");
const displayPatientsButton = document.getElementById("displayPatientsButton");
const patientList = document.getElementById("patientList");

function displayPatients() {
    patientList.textContent = "";

    if (patients.length === 0) {
        patientList.textContent = "No patient records yet.";
    }

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];
        const paragraph = document.createElement("p");

        paragraph.textContent = `${patient.patientId}: ${patient.firstName} ${patient.lastName}`;
        patientList.appendChild(paragraph);
    }
}

function addPatient() {
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();

    if (firstName === "") {
        alert("Please enter a first name.");
        return;
    }

    if (lastName === "") {
        alert("Please enter a last name.");
        return;
    }

    const newPatient = {
        patientId: `P${nextPatientNumber}`,
        firstName: firstName,
        lastName: lastName
    };

    patients.push(newPatient);
    nextPatientNumber++;
    displayPatients();
}

addPatientButton.addEventListener("click", function() {
    addPatient();
});

displayPatientsButton.addEventListener("click", function() {
    displayPatients();
});