
// 1. Get HTML Elements

const password = document.getElementById("password");
const length = document.getElementById("length");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generate = document.getElementById("generate");
const copy = document.getElementById("copy");
const message = document.getElementById("message");


// 2. Generate Password Function

function generatePassword() {

    let characters = "";

    // Check selected options

    if (uppercase.checked) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (lowercase.checked) {
        characters += "abcdefghijklmnopqrstuvwxyz";
    }

    if (numbers.checked) {
        characters += "0123456789";
    }

    if (symbols.checked) {
        characters += "@#$%&*!?";
    }

    // Check if an option is selected

    if (characters === "") {
        message.textContent = "Veuillez choisir au moins une option !";
        password.value = "";
        return;
    }

    // Get password length

    let passwordLength = Number(length.value);

    if (!Number.isInteger(passwordLength) ||
        passwordLength < 4 ||
        passwordLength > 30) {

        message.textContent = "La longueur doit être entre 4 et 30 !";
        password.value = "";
        return;
    }

    // Generate random password

    let result = "";

    for (let i = 0; i < passwordLength; i++) {

        let randomIndex = Math.floor(
            Math.random() * characters.length
        );

        result += characters[randomIndex];
    }

    // Display password

    password.value = result;

    message.textContent = "Mot de passe généré avec succès !";
}


// 3. Generate Button Event

generate.addEventListener("click", function() {

    generatePassword();

});


// 4. Copy Password Function

copy.addEventListener("click", async function() {

    if (password.value === "") {
        alert("Veuillez générer un mot de passe !");
        return;
    }

    try {
        await navigator.clipboard.writeText(password.value);

        alert("Mot de passe copié avec succès !");

    } catch (error) {
        alert("Erreur lors de la copie !");
    }

});