const patient1 = {
    patientId: "P001",
    firstName: "Isla",
    lastName: "Duncan",
    dateOfBirth: "1995-05-12",
    sex: "Female",
    mobile: "07700900001",
    email: "isla.duncan@example.com",
    height: 165,
    weight: 65,
    healthInformation: "Asthma"
};

const patient2 = {
    patientId: "P002",
    firstName: "Erin",
    lastName: "Jones",
    dateOfBirth: "2000-08-20",
    sex: "Female",
    mobile: "07700900002",
    email: "erin.jones@example.com",
    height: 172,
    weight: 70,
    healthInformation: ""
};

let patients = [patient1, patient2];
let nextPatientNumber = 101;
let editingPatientId = "";

const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const dateOfBirthInput = document.getElementById("dateOfBirth");
const sexInput = document.getElementById("sex");
const mobileInput = document.getElementById("mobile");
const emailInput = document.getElementById("email");
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const healthInformationInput = document.getElementById("healthInformation");
const addPatientButton = document.getElementById("addPatientButton");
const displayPatientsButton = document.getElementById("displayPatientsButton");
const searchInput = document.getElementById("searchInput");
const searchPatientButton = document.getElementById("searchPatientButton");
const patientList = document.getElementById("patientList");
const cancelEditButton = document.getElementById("cancelEditButton");
const formHeading = document.getElementById("formHeading");
const patientMessage = document.getElementById("patientMessage");
const patientStatistics = document.getElementById("patientStatistics");
const filterSexInput = document.getElementById("filterSex");
const filterBMIInput = document.getElementById("filterBMI");
const filterPatientsButton = document.getElementById("filterPatientsButton");
const clearFiltersButton = document.getElementById("clearFiltersButton");
const sortInput = document.getElementById("sortPatients");
const sortPatientsButton = document.getElementById("sortPatientsButton");

function savePatients() {
    localStorage.setItem("patientRecords", JSON.stringify(patients));
    localStorage.setItem("nextPatientNumber", JSON.stringify(nextPatientNumber));
}

function loadPatients() {
    const storedPatients = localStorage.getItem("patientRecords");
    const storedPatientNumber = localStorage.getItem("nextPatientNumber");

    if (storedPatients !== null) {
        patients = JSON.parse(storedPatients);
    }

    if (storedPatientNumber !== null) {
        nextPatientNumber = JSON.parse(storedPatientNumber);
    }
}

function calculateAge(dateOfBirth) {
    const today = new Date();
    const birthDate = new Date(dateOfBirth + "T00:00:00");
    let age = today.getFullYear() - birthDate.getFullYear();

    if (today.getMonth() < birthDate.getMonth()) {
        age--;
    } else if (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate()) {
        age--;
    }

    return age;
}

function calculateBMI(height, weight) {
    const heightInMetres = height / 100;
    const bmi = weight / (heightInMetres * heightInMetres);

    return bmi;
}

function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return "Underweight";
    } else if (bmi < 25) {
        return "Normal";
    } else if (bmi < 30) {
        return "Overweight";
    } else {
        return "Obese";
    }
}

function displayPatients(collection) {
    patientList.textContent = "";

    const sortedPatients = sortPatientCollection(collection);

    if (sortedPatients.length === 0) {
        patientList.textContent = "No patient records yet.";
    }

    for (let i = 0; i < sortedPatients.length; i++) {
        const patient = sortedPatients[i];
        const paragraph = document.createElement("p");

        const age = calculateAge(patient.dateOfBirth);
        const bmi = calculateBMI(patient.height, patient.weight);
        const bmiCategory = getBMICategory(bmi);

        let healthInformation = patient.healthInformation;

        if (healthInformation === "") {
            healthInformation = "Not provided";
        }

        paragraph.textContent = `${patient.patientId}: ${patient.firstName} ${patient.lastName}, date of birth: ${patient.dateOfBirth}, age: ${age}, sex: ${patient.sex}, mobile: ${patient.mobile}, email: ${patient.email}, height: ${patient.height} cm, weight: ${patient.weight} kg, BMI: ${bmi}, category: ${bmiCategory}, health information: ${healthInformation}`;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit patient";

        editButton.addEventListener("click", function() {
            editPatient(patient.patientId);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete patient";

        deleteButton.addEventListener("click", function() {
            deletePatient(patient.patientId);
        });

        paragraph.appendChild(editButton);
        paragraph.appendChild(deleteButton);
        patientList.appendChild(paragraph);
    }
}

function searchPatients() {
    const searchTerm = searchInput.value.trim();
    const matchingPatients = [];

    filterSexInput.value = "";
    filterBMIInput.value = "";

    if (searchTerm === "") {
        patientList.textContent = "Please enter a patient ID or name.";
        return;
    }

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];

        if (patient.patientId === searchTerm ||
            patient.firstName === searchTerm ||
            patient.lastName === searchTerm) {
            matchingPatients.push(patient);
        }
    }

    if (matchingPatients.length === 0) {
        patientList.textContent = "No matching patient records found.";
        return;
    }

    displayPatients(matchingPatients);
}

function filterPatients() {
    const selectedSex = filterSexInput.value;
    const selectedBMI = filterBMIInput.value;
    const matchingPatients = [];

    searchInput.value = "";

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];
        const bmi = calculateBMI(patient.height, patient.weight);
        const bmiCategory = getBMICategory(bmi);

        let matchesSex = true;
        let matchesBMI = true;

        if (selectedSex !== "" && patient.sex !== selectedSex) {
            matchesSex = false;
        }

        if (selectedBMI !== "" && bmiCategory !== selectedBMI) {
            matchesBMI = false;
        }

        if (matchesSex && matchesBMI) {
            matchingPatients.push(patient);
        }
    }

    if (matchingPatients.length === 0) {
        patientList.textContent = "No patients match the selected filters.";
        return;
    }

    displayPatients(matchingPatients);
}

function clearPatientFilters() {
    filterSexInput.value = "";
    filterBMIInput.value = "";
    searchInput.value = "";

    displayPatients(patients);
}

function getSurnameSortValue(surname) {
    const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
    let sortValue = "";

    for (let i = 0; i < surname.length; i++) {
        let character = surname[i];

        for (let j = 0; j < uppercaseLetters.length; j++) {
            if (character === uppercaseLetters[j]) {
                character = lowercaseLetters[j];
                break;
            }
        }

        sortValue += character;
    }

    return sortValue;
}

function getPatientSortValue(patient, sortOption) {
    if (sortOption === "surnameAscending" ||
        sortOption === "surnameDescending") {
        return getSurnameSortValue(patient.lastName);
    } else if (sortOption === "ageAscending" ||
        sortOption === "ageDescending") {
        return calculateAge(patient.dateOfBirth);
    } else {
        return calculateBMI(patient.height, patient.weight);
    }
}

function sortPatientCollection(collection) {
    const sortedPatients = [];
    const sortOption = sortInput.value;

    for (let i = 0; i < collection.length; i++) {
        sortedPatients.push(collection[i]);
    }

    if (sortOption === "") {
        return sortedPatients;
    }

    const ascending = sortOption === "surnameAscending" ||
        sortOption === "ageAscending" ||
        sortOption === "bmiAscending";

    for (let i = 0; i < sortedPatients.length - 1; i++) {
        for (let j = 0; j < sortedPatients.length - 1 - i; j++) {
            const firstPatient = sortedPatients[j];
            const secondPatient = sortedPatients[j + 1];

            const firstValue = getPatientSortValue(firstPatient, sortOption);
            const secondValue = getPatientSortValue(secondPatient, sortOption);

            if ((ascending && firstValue > secondValue) ||
                (!ascending && firstValue < secondValue)) {
                sortedPatients[j] = secondPatient;
                sortedPatients[j + 1] = firstPatient;
            }
        }
    }

    return sortedPatients;
}

function sortPatients() {
    if (searchInput.value.trim() !== "") {
        searchPatients();
    } else {
        filterPatients();
    }
}

function editPatient(patientId) {
    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];

        if (patient.patientId === patientId) {
            editingPatientId = patient.patientId;
            firstNameInput.value = patient.firstName;
            lastNameInput.value = patient.lastName;
            dateOfBirthInput.value = patient.dateOfBirth;
            sexInput.value = patient.sex;
            mobileInput.value = patient.mobile;
            emailInput.value = patient.email;
            heightInput.value = patient.height;
            weightInput.value = patient.weight;
            healthInformationInput.value = patient.healthInformation;

            formHeading.textContent = `Editing patient ${editingPatientId}`;
            addPatientButton.textContent = "Save changes";
            cancelEditButton.disabled = false;
            patientMessage.textContent = "";

            return;
        }
    }
}

function deletePatient(patientId) {
    const remainingPatients = [];
    let patientFound = false;

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];

        if (patient.patientId === patientId) {
            const confirmed = confirm(`Are you sure you want to delete patient ${patient.patientId}: ${patient.firstName} ${patient.lastName}? This cannot be undone.`);

            if (!confirmed) {
                patientMessage.textContent = "Deletion cancelled. No changes made.";
                return;
            }

            patientFound = true;
        } else {
            remainingPatients.push(patient);
        }
    }

    if (!patientFound) {
        patientMessage.textContent = "Patient record not found.";
        return;
    }

    patients = remainingPatients;

    if (editingPatientId === patientId) {
        resetPatientForm();
    }

    savePatients();
    displayStatistics();
    clearPatientFilters();

    patientMessage.textContent = `Patient ${patientId} successfully deleted.`;
}

function resetPatientForm() {
    editingPatientId = "";

    firstNameInput.value = "";
    lastNameInput.value = "";
    dateOfBirthInput.value = "";
    sexInput.value = "";
    mobileInput.value = "";
    emailInput.value = "";
    heightInput.value = "";
    weightInput.value = "";
    healthInformationInput.value = "";

    formHeading.textContent = "Add patient";
    addPatientButton.textContent = "Add patient";
    cancelEditButton.disabled = true;
}

function hasValidNameCharacters(name) {
    let hasLetter = false;

    for (let i = 0; i < name.length; i++) {
        const character = name[i];
        const isUppercase = character >= "A" && character <= "Z";
        const isLowercase = character >= "a" && character <= "z";
        const isSeparator = character === " " || character === "-" ||
            character === "'" || character === "’";

        if (isUppercase || isLowercase) {
            hasLetter = true;
        } else if (!isSeparator) {
            return false;
        }
    }

    return hasLetter;
}

function isValidMobile(mobile) {
    if (mobile.length !== 11) {
        return false;
    }

    if (mobile[0] !== "0" || mobile[1] !== "7") {
        return false;
    }

    for (let i = 0; i < mobile.length; i++) {
        const character = mobile[i];

        if (character < "0" || character > "9") {
            return false;
        }
    }

    return true;
}

function isValidEmail(email) {
    let atCount = 0;
    let atPosition = -1;
    let dotPosition = -1;

    for (let i = 0; i < email.length; i++) {
        const character = email[i];
        const isUppercase = character >= "A" && character <= "Z";
        const isLowercase = character >= "a" && character <= "z";
        const isDigit = character >= "0" && character <= "9";

        if (character === "@") {
            atCount++;
            atPosition = i;
        } else if (character === ".") {
            dotPosition = i;

            if (email[i - 1] === ".") {
                return false;
            }
        } else if (!isUppercase && !isLowercase && !isDigit &&
            character !== "-" && character !== "_" && character !== "+") {
            return false;
        }
    }

    if (atCount !== 1) {
        return false;
    }

    if (atPosition <= 0) {
        return false;
    }

    if (dotPosition <= atPosition + 1) {
        return false;
    }

    if (dotPosition === email.length - 1) {
        return false;
    }

    if (email[0] === "." || email[atPosition - 1] === "." ||
        email[atPosition + 1] === ".") {
        return false;
    }

    for (let i = atPosition + 1; i < email.length; i++) {
        const character = email[i];

        if (character === "_" || character === "+") {
            return false;
        }

        if (character === "-") {
            if (i === atPosition + 1 || i === email.length - 1 ||
                email[i - 1] === "." || email[i + 1] === ".") {
                return false;
            }
        }
    }

    return true;
}

function savePatient() {
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const dateOfBirth = dateOfBirthInput.value;
    const sex = sexInput.value;
    const mobile = mobileInput.value.trim();
    const email = emailInput.value.trim();
    const heightText = heightInput.value.trim();
    const height = Number(heightText);
    const weightText = weightInput.value.trim();
    const weight = Number(weightText);
    const healthInformation = healthInformationInput.value.trim();

    if (firstName === "") {
        alert("Please enter a first name.");
        return;
    }

    if (lastName === "") {
        alert("Please enter a last name.");
        return;
    }

    const validFirstNameLength = firstName.length >= 2 && firstName.length <= 20;
    const validLastNameLength = lastName.length >= 2 && lastName.length <= 30;

    if (!validFirstNameLength) {
        alert("First name must be between 2 and 20 characters.");
        return;
    }

    if (!validLastNameLength) {
        alert("Last name must be between 2 and 30 characters.");
        return;
    }

    if (!hasValidNameCharacters(firstName)) {
        alert("Check the first name. Use A-Z letters, spaces, hyphens or apostrophes.");
        return;
    }

    if (!hasValidNameCharacters(lastName)) {
        alert("Check the last name. Use A-Z letters, spaces, hyphens or apostrophes.");
        return;
    }

    if (dateOfBirth === "") {
        alert("Please enter a valid date of birth.");
        return;
    }

    const age = calculateAge(dateOfBirth);
    const validAge = age >= 0 && age <= 120;

    if (!validAge) {
        alert("Patient age must be between 0 and 120 years.");
        return;
    }

    if (sex !== "Male" && sex !== "Female") {
        alert("Please select Male or Female.");
        return;
    }

    if (!isValidMobile(mobile)) {
        alert("Mobile number must contain 11 digits and begin with 07.");
        return;
    }

    if (!isValidEmail(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    const validHeight = heightText !== "" && height >= 30 && height <= 200;

    if (!validHeight) {
        alert("Enter a height between 30 and 200 cm.");
        return;
    }

    const validWeight = weightText !== "" && weight >= 1 && weight <= 200;

    if (!validWeight) {
        alert("Enter a weight between 1 and 200 kg.");
        return;
    }

    let patientId = `P${nextPatientNumber}`;

    if (editingPatientId !== "") {
        patientId = editingPatientId;
    }

    const patientRecord = {
        patientId: patientId,
        firstName: firstName,
        lastName: lastName,
        dateOfBirth: dateOfBirth,
        sex: sex,
        mobile: mobile,
        email: email,
        height: height,
        weight: weight,
        healthInformation: healthInformation
    };

    if (editingPatientId === "") {
        patients.push(patientRecord);
        nextPatientNumber++;
        patientMessage.textContent = `Patient ${patientId} successfully added.`;
    } else {
        let patientFound = false;

        for (let i = 0; i < patients.length; i++) {
            if (patients[i].patientId === editingPatientId) {
                patients[i] = patientRecord;
                patientFound = true;
                break;
            }
        }

        if (!patientFound) {
            patientMessage.textContent = "Patient record not found.";
            return;
        }

        patientMessage.textContent = `Patient ${patientId} successfully updated.`;
    }

    savePatients();
    displayStatistics();
    resetPatientForm();
    clearPatientFilters();
}

function getAverageBMI(sex) {
    let sum = 0;
    let count = 0;

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];

        if (patient.sex === sex) {
            sum += calculateBMI(patient.height, patient.weight);
            count++;
        }
    }

    if (count === 0) {
        return "N/A";
    }

    return sum / count;
}

function countBMICategory(category) {
    let count = 0;

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];
        const bmi = calculateBMI(patient.height, patient.weight);

        if (getBMICategory(bmi) === category) {
            count++;
        }
    }

    return count;
}

function countFemalesAged50OrAbove() {
    let count = 0;

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];
        const age = calculateAge(patient.dateOfBirth);

        if (patient.sex === "Female" && age >= 50) {
            count++;
        }
    }

    return count;
}

function displayStatistics() {
    patientStatistics.textContent = "";

    const statistics = [
        `Total patients: ${patients.length}`,
        `Average male BMI: ${getAverageBMI("Male")}`,
        `Average female BMI: ${getAverageBMI("Female")}`,
        `Underweight: ${countBMICategory("Underweight")}`,
        `Normal: ${countBMICategory("Normal")}`,
        `Overweight: ${countBMICategory("Overweight")}`,
        `Obese: ${countBMICategory("Obese")}`,
        `Female patients aged 50 or above: ${countFemalesAged50OrAbove()}`
    ];

    for (let i = 0; i < statistics.length; i++) {
        const paragraph = document.createElement("p");
        paragraph.textContent = statistics[i];
        patientStatistics.appendChild(paragraph);
    }
}

addPatientButton.addEventListener("click", function() {
    savePatient();
});

displayPatientsButton.addEventListener("click", function() {
    clearPatientFilters();
});

searchPatientButton.addEventListener("click", function() {
    searchPatients();
});

cancelEditButton.addEventListener("click", function() {
    resetPatientForm();
    patientMessage.textContent = "Editing cancelled. No changes saved.";
});

filterPatientsButton.addEventListener("click", function() {
    filterPatients();
});

clearFiltersButton.addEventListener("click", function() {
    clearPatientFilters();
});

sortPatientsButton.addEventListener("click", function() {
    sortPatients();
});

loadPatients();
displayStatistics();
console.log(patients.length);