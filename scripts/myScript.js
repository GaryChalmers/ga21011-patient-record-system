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
console.log(patients[0].patientId);
console.log(patients[1].firstName);

const patientName = document.getElementById("patientName");
patientName.textContent = `${patients[1].firstName} ${patients[1].lastName}`;