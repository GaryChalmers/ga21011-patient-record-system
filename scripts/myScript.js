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

console.log(patients.length);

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

displayPatientsButton.addEventListener("click", displayPatients);