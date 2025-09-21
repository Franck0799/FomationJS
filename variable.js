// ========================================
// EXERCICES JAVASCRIPT - 30 JOURS DE JAVASCRIPT
// ========================================


/// JOUR 2 ////

console.log("=== NIVEAU 1 ===\n");

// 1. Déclarer une variable challenge
let challenge = "30 jours de JavaScript";

// 2. Imprimer la chaîne
console.log("1. Chaîne:", challenge);

// 3. Imprimer la longueur
console.log("2. Longueur:", challenge.length);

// 4. Convertir en majuscules
console.log("3. Majuscules:", challenge.toUpperCase());

// 5. Convertir en minuscules
console.log("4. Minuscules:", challenge.toLowerCase());

// 6. Découper le premier mot
console.log("5. Premier mot avec substr():", challenge.substr(0, 2));
console.log("5. Premier mot avec substring():", challenge.substring(0, 2));

// 7. Supprimer "Days Of JavaScript" de "30 Days Of JavaScript"
let englishVersion = "30 Days Of JavaScript";
let withoutDaysOf = englishVersion.replace("Days Of JavaScript", "").trim();
console.log("6. Sans 'Days Of JavaScript':", withoutDaysOf);

// 8. Vérifier si contient "Script"
console.log("7. Contient 'Script':", challenge.includes("Script"));

// 9. Diviser en tableau
console.log("8. Divisé en tableau:", challenge.split());

// 10. Diviser "30 Days Of JavaScript" par espaces
console.log("9. '30 Days Of JavaScript' divisé:", englishVersion.split(" "));

// 11. Diviser la chaîne des entreprises
let companies = "Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon";
console.log("10. Entreprises divisées:", companies.split(", "));+

// 12. Remplacer JavaScript par Python
console.log("11. Remplacé par Python:", challenge.replace("JavaScript", "Python"));

// 13. Caractère à l'index 15
console.log("12. Caractère à l'index 15:", challenge.charAt(15));

// 14. Code de caractère de J
console.log("13. Code de caractère de 'J':", challenge.charCodeAt(challenge.indexOf('J')));

// 15. Position de la première occurrence de 'a'
console.log("14. Première position de 'a':", challenge.indexOf('a'));

// 16. Position de la dernière occurrence de 'a'
console.log("15. Dernière position de 'a':", challenge.lastIndexOf('a'));

// 17. Phrase avec "because"
let becauseSentence = "Vous ne pouvez pas terminer une phrase par because because because est une conjonction";

// Position de la première occurrence de "because"
console.log("16. Première position de 'because':", becauseSentence.indexOf('because'));

// Position de la dernière occurrence de "because"
console.log("17. Dernière position de 'because':", becauseSentence.lastIndexOf('because'));

// Utiliser search() pour trouver "because"
console.log("18. Position avec search():", becauseSentence.search('because'));

// 18. Utiliser trim()
let stringWithSpaces = " 30 jours de JavaScript ";
console.log("19. Avant trim:", `"${stringWithSpaces}"`);
console.log("19. Après trim:", `"${stringWithSpaces.trim()}"`);

// 19. startsWith()
console.log("20. Commence par '30':", englishVersion.startsWith('30'));

// 20. endsWith()
console.log("21. Se termine par 'Script':", englishVersion.endsWith('Script'));

// 21. match() pour trouver tous les 'a'
console.log("22. Tous les 'a':", challenge.match(/a/g));

// 22. concat()
let part1 = "30 jours de ";
let part2 = "JavaScript";
console.log("23. Concaténation:", part1.concat(part2));

// 23. repeat()
console.log("24. Répété 2 fois:", challenge.repeat(2));

console.log("\n=== NIVEAU 2 ===\n");

// 1. Imprimer la citation de John Holmes
console.log("1. Citation John Holmes:");
console.log("The quote 'There is no exercise better for the heart than reaching down and lifting people up.' by John Holmes teaches us to help one another.");

// 2. Imprimer la citation de Mère Teresa
console.log("\n2. Citation Mère Teresa:");
console.log("\"Love is not patronizing and charity isn't about pity, it is about love. Charity and love are the same -- with charity you give love, so don't just give money but reach out your hand instead.\"");

// 3. Vérifier typeof '10' === 10
console.log("\n3. typeof '10' === 10:", typeof '10' === typeof 10);
console.log("3. '10' converti:", parseInt('10') === 10);

// 4. Vérifier parseFloat('9.8') === 10
console.log("\n4. parseFloat('9.8') === 10:", parseFloat('9.8') === 10);
console.log("4. Arrondi à 10:", Math.ceil(parseFloat('9.8')) === 10);

// 5. Vérifier "on" dans Python et jargon
let python = "Python";
let jargon = "jargon";
console.log("\n5. 'on' dans Python:", python.includes('on'));
console.log("5. 'on' dans jargon:", jargon.includes('on'));

// 6. Vérifier si "jargon" est dans la phrase
let sentence = "J'espère que ce cours ne contient pas de jargon";
console.log("\n6. Phrase contient 'jargon':", sentence.includes('jargon'));

// 7. Nombre aléatoire entre 0 et 100
console.log("\n7. Nombre aléatoire 0-100:", Math.floor(Math.random() * 101));

// 8. Nombre aléatoire entre 50 et 100
console.log("8. Nombre aléatoire 50-100:", Math.floor(Math.random() * 51) + 50);

// 9. Nombre aléatoire entre 0 et 255
console.log("9. Nombre aléatoire 0-255:", Math.floor(Math.random() * 256));

// 10. Caractère aléatoire de "JavaScript"
let jsString = "JavaScript";
let randomIndex = Math.floor(Math.random() * jsString.length);
console.log("10. Caractère aléatoire de 'JavaScript':", jsString[randomIndex]);

// 11. Motif avec console.log()
console.log("\n11. Motif:");
console.log("1 1 1 1 1");
console.log("2 1 2 4 8");
console.log("3 1 3 9 27");
console.log("4 1 4 16 64");
console.log("5 1 5 25 125");

// Version générée par boucle
console.log("\n11. Motif généré par boucle:");
for(let i = 1; i <= 5; i++) {
    console.log(`${i} 1 ${i} ${i*i} ${i*i*i}`);
}

// 12. Extraire "because because because"
let longSentence = "Vous ne pouvez pas terminer une phrase par because because because est une conjonction";
let startPos = longSentence.indexOf('because');
let extracted = longSentence.substr(startPos, 21); // "because because because"
console.log("\n12. Extrait avec substr():", extracted);

// Alternative plus précise
let becausePattern = longSentence.match(/because because because/)[0];
console.log("12. Extrait avec match():", becausePattern);




 //// JOUR 1 /////

 //EXERCICE 1,2 et 3

 //les commentaires peuvent rendre le code lisible.
// Bienvenue sur 30DaysOfJavaScript

/*
Les commentaires peuvent rendre le code lisible,
facile à réutiliser et informatif.
*/

 //EXERCICE 4
// variable.js - Déclaration de variables avec différents types de données

// Type string (chaîne de caractères)
let mexage = "Bonjour le monde";
let noms = "Jean";

// Type boolean (booléen)
let estVrai = true;
let estFaux = false;

// Type undefined (indéfini)
let variableIndefinie;
let autreVariable = undefined;

// Type null (nul)
let variableNulle = null;
let donneeVide = null;

//EXERCICE 5
// datatypes.js - Vérification des types de données avec typeof

// // Déclaration des variables avec différents types
// let message = "Bonjour le monde";
// let age = 25;
// let estVrai = true;
// let variableIndefinie;
// let variableNulle = null;
// let tableau = [1, 2, 3];
// let objet = { nom: "Jean", age: 30 };

// Utilisation de l'opérateur typeof pour vérifier les types de données
console.log("Type de 'message':", typeof message);           // string
console.log("Type de 'age':", typeof age);                   // number
console.log("Type de 'estVrai':", typeof estVrai);          // boolean
console.log("Type de 'variableIndefinie':", typeof variableIndefinie); // undefined
console.log("Type de 'variableNulle':", typeof variableNulle);         // object (particularité de JavaScript)
console.log("Type de 'tableau':", typeof tableau);          // object
console.log("Type de 'objet':", typeof objet);             // object

// Vérifications additionnelles
console.log("Type d'une fonction:", typeof console.log);    // function
console.log("Type d'un nombre décimal:", typeof 3.14);     // number
console.log("Type d'un BigInt:", typeof 123n);             // big

//EXERCICE 6 : Déclarer quatre variables sans leur attribuer de valeurs
let variable1;
let variable2;
let variable3;
let variable4;

//EXERCICE 7 : Déclarer quatre variables avec des valeurs attribuées
let nom = "Marie";
let ages = 28;
let estEtudiant = true;
let score = 95.5;

//EXERCICE 8: Déclarer des variables sur plusieurs lignes
let prenom = "Pierre";
let nomFamille = "Dupont";
let etatMatrimonial = "Célibataire";
let pays = "France";
let monAges = 30;

//EXERCICE 9 : Déclarer des variables sur une seule ligne
let prenom2 = "Sophie", nomFamille2 = "Martin", etatMarital2 = "Mariée", pays2 = "Canada", monAge2 = 25;

//EXERCICE 10 : Déclarer myAge et yourAge et les afficher dans la console
let monAge = 24;
let tonAge = 27;

console.log('Mon âge:', monAge);
console.log("Votre âge:", tonAge);
console.log("Différence d'âge:", Math.abs(monAge - tonAge), "ans");


/// JOUR 3 ///

// NIVEAU 1 //

// 1. Déclaration de variables et vérification des types
let firstName = "Jean";
let lastName = "Dupont";
let country = "France";
let city = "Paris";
let age = 25;
let isMarried = false;
let year = 2024;


console.log(`firstName: ${firstName} - Type: ${typeof firstName}`);
console.log(`lastName: ${lastName} - Type: ${typeof lastName}`);
console.log(`country: ${country} - Type: ${typeof country}`);
console.log(`city: ${city} - Type: ${typeof city}`);
console.log(`age: ${age} - Type: ${typeof age}`);
console.log(`isMarried: ${isMarried} - Type: ${typeof isMarried}`);
console.log(`year: ${year} - Type: ${typeof year}\n`);

// 2. Vérifications

console.log(`Le type de "10" est-il égal à 10? ${typeof "10" === typeof 10}`);
console.log(`parseInt('9.8') est-il égal à 10? ${parseInt('9.8') === 10}\n`);

// 3. Valeurs véridiques et fausses

console.log(`true: ${Boolean(true)}`);
console.log(`"Hello": ${Boolean("Hello")}`);
console.log(`42: ${Boolean(42)}`);


console.log(`false: ${Boolean(false)}`);
console.log(`0: ${Boolean(0)}`);
console.log(`"": ${Boolean("")}\n`);

// 5. Expressions de comparaison

console.log(`4 > 3: ${4 > 3}`);
console.log(`4 >= 3: ${4 >= 3}`);
console.log(`4 < 3: ${4 < 3}`);
console.log(`4 <= 3: ${4 <= 3}`);
console.log(`4 == 4: ${4 == 4}`);
console.log(`4 === 4: ${4 === 4}`);
console.log(`4 != 4: ${4 != 4}`);
console.log(`4 !== 4: ${4 !== 4}`);
console.log(`4 != '4': ${4 != '4'}`);
console.log(`4 == '4': ${4 == '4'}`);
console.log(`4 === '4': ${4 === '4'}\n`);

// 6. Longueur de chaînes
let pythons = "Python";
let jargons = "Jargon";

console.log(`Longueur de "${python}": ${python.length}`);
console.log(`Longueur de "${jargon}": ${jargon.length}`);
console.log(`Python est-il plus long que Jargon? ${python.length > jargon.length}\n`);

// 7. Expressions logiques

console.log(`4 > 3 && 10 < 12: ${4 > 3 && 10 < 12}`);
console.log(`4 > 3 && 10 > 12: ${4 > 3 && 10 > 12}`);
console.log(`4 > 3 || 10 < 12: ${4 > 3 || 10 < 12}`);
console.log(`4 > 3 || 10 > 12: ${4 > 3 || 10 > 12}`);
console.log(`!(4 > 3): ${!(4 > 3)}`);
console.log(`!(4 < 3): ${!(4 < 3)}`);
console.log(`!false: ${!false}`);
console.log(`!(4 > 3 && 10 < 12): ${!(4 > 3 && 10 < 12)}`);
console.log(`!(4 > 3 && 10 > 12): ${!(4 > 3 && 10 > 12)}`);
console.log(`!(4 === '4'): ${!(4 === '4')}`);

let dragon = "dragon";
console.log(`Il n'y a pas de "on" dans dragon: ${!dragon.includes("on")}`);
console.log(`Il n'y a pas de "on" dans python: ${!python.toLowerCase().includes("on")}\n`);

// 8. information sur la Date

let now = new Date();
console.log(`Année actuelle: ${now.getFullYear()}`);
console.log(`Mois actuel (nombre): ${now.getMonth() + 1}`);
console.log(`Date du jour: ${now.getDate()}`);
console.log(`Jour de la semaine (nombre): ${now.getDay()}`);
console.log(`Heures actuelles: ${now.getHours()}`);
console.log(`Minutes actuelles: ${now.getMinutes()}`);
console.log(`Secondes depuis le 1er janvier 1970: ${now.getTime()}\n`);

/// NIVEAU 2 ///

// 9. Aire du triangle (simulation avec des valeurs)
function aireTriangle() 
{
    // Simulation de l'entrée utilisateur
    let base = 20;
    let height = 10;
    let area = 0.5 * base * height;
   
    console.log(`Base: ${base}, Hauteur: ${height}`); // premiere methode
    console.log(`L'aire du triangle est ${area}\n`); // deuxieme methode
}
aireTriangle();

// 10. Périmètre du triangle
function perimetreTriangle()
 {
    let a = 5, b = 4, c = 3;
    let perimeter = a + b + c;
    
    console.log(`Côté a: ${a}, Côté b: ${b}, Côté c: ${c}`);
    console.log(`Le périmètre du triangle est ${perimeter}\n`);
}
perimetreTriangle();

// 11. Rectangle
function Rectangle() 
{
    let length = 10, width = 5;
    let area = length * width;
    let perimeter = 2 * (length + width);
   
    console.log(`Longueur: ${length}, Largeur: ${width}`);
    console.log(`Aire: ${area}, Périmètre: ${perimeter}\n`);
}
Rectangle();

// 12. Cercle
function cercle()
 {
    let radius = 7;
    let pi = 3.14;
    let area = pi * radius * radius;
    let circumference = 2 * pi * radius;
    
    console.log(`Rayon: ${radius}`);
    console.log(`Aire: ${area}, Circonférence: ${circumference}\n`);
}
cercle();

// 13. Équation linéaire y = 2x - 2


// 14. Pente entre deux points


// 15. Équation quadratique y = x² + 6x + 9


// 16. Calcul de salaire
function salaire() 
{
    let hours = 40;
    let ratePerHour = 28;
    let weeklySalary = hours * ratePerHour;
 
    console.log(`Heures: ${hours}, Tarif/heure: ${ratePerHour}`);
    console.log(`Votre salaire hebdomadaire est ${weeklySalary}\n`);
}
salaire();

// 17. Longueur du nom
function nomLong() {
    let myName = "Alexandre";
   
    if (myName.length > 7) {
        console.log(`Votre nom ${myName} est long`);
    } else {
        console.log(`Votre nom ${myName} est court`);
    }
    console.log();
}
nomLong();

// 18. Comparaison prénom/nom de famille
function compareNoms() {
    let firstName = 'Alexandre';
    let lastName = 'Martin';
   
    if (firstName.length > lastName.length) {
        console.log(`Votre prénom, ${firstName} est plus long que votre nom de famille, ${lastName}`);
    } else if (lastName.length > firstName.length) {
        console.log(`Votre nom de famille, ${lastName} est plus long que votre prénom, ${firstName}`);
    } else {
        console.log(`Votre prénom et votre nom de famille ont la même longueur`);
    }
    console.log();
}
compareNoms();

// 19. Comparaison d'âges

function compareAges() {
    let myAge = 30;
    let yourAge = 25;
    let difference = Math.abs(myAge - yourAge);
   
    if (myAge > yourAge) {
        console.log(`J'ai ${difference} ans de plus que vous.`);
    } else if (yourAge > myAge) {
        console.log(`Vous avez ${difference} ans de plus que moi.`);
    } else {
        console.log(`Nous avons le même âge.`);
    }
    console.log();
}
compareAges();

// 20. Vérification âge de conduite
function ageconduite() {
    let birthYear = 2005;
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;
   
    console.log(`Année de naissance: ${birthYear}`);
    if (age >= 18) {
        console.log(`Vous avez ${age} ans. Vous êtes assez âgé pour conduire`);
    } else {
        let yearsToWait = 18 - age;
        console.log(`Vous avez ${age} ans. Vous pourrez conduire dans ${yearsToWait} ans.`);
    }
    console.log();
}
ageconduite();

// 21. Calcul des secondes de vie
function secondVie() {
    let years = 75;
    let secondsPerYear = 365.25 * 24 * 60 * 60; // Inclut les années bissextiles
    let totalSeconds = years * secondsPerYear;
    
    console.log(`Années de vie: ${years}`);
    console.log(`Vous avez vécu ${Math.round(totalSeconds)} secondes.\n`);
}
secondVie();

// 22. Formats de date lisibles
function formatsDate() {
    let now = new Date();
    let year = now.getFullYear();
    let month = String(now.getMonth() + 1).padStart(2, '0');
    let day = String(now.getDate()).padStart(2, '0');
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    
    //differents types d'écritures

    console.log(`YYYY-MM-DD HH:mm : ${year}-${month}-${day} ${hours}:${minutes}`);
    console.log(`DD-MM-YYYY HH:mm : ${day}-${month}-${year} ${hours}:${minutes}`);
    console.log(`DD/MM/YYYY HH:mm : ${day}/${month}/${year} ${hours}:${minutes}\n`);
}
formatsDate();

/// NIVEAU 3 ///

// 23. Format d'heure avec padding
function heure() {
    let now = new Date();
    let year = now.getFullYear();
    let month = String(now.getMonth() + 1).padStart(2, '0');
    let day = String(now.getDate()).padStart(2, '0');
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    
    console.log(`${year}-${month}-${day} ${hours}:${minutes}`);
}
heure();


//// JOUR 4 ////

console.log("=== NIVEAU 1 ===\n");

// 1. Vérification de l'âge pour conduire
function checkDrivingAge() {
    console.log("1. Vérification de l'âge pour conduire:");
    
    // Simulation avec différents âges
    let testAges = [30, 15, 18, 12];
    
    testAges.forEach(age => {
        console.log(`Enter your age: ${age}`);
        if (age >= 18) {
            console.log("You are old enough to drive.");
        } else {
            let yearsLeft = 18 - age;
            console.log(`You are left with ${yearsLeft} years to drive.`);
        }
        console.log();
    });
}
checkDrivingAge();

// 2. Comparaison d'âges
function compareAges() {
    console.log("2. Comparaison d'âges:");
    
    let myAge = 25;
    
    // Simulation avec différents âges utilisateur
    let testYourAges = [30, 20, 25];
    
    testYourAges.forEach(yourAge => {
        console.log(`My age: ${myAge}`);
        console.log(`Enter your age: ${yourAge}`);
        
        if (yourAge > myAge) {
            let difference = yourAge - myAge;
            console.log(`You are ${difference} years older than me.`);
        } else if (myAge > yourAge) {
            let difference = myAge - yourAge;
            console.log(`I am ${difference} years older than you.`);
        } else {
            console.log("We are the same age.");
        }
        console.log();
    });
}
compareAges();

// 3. Comparaison de deux nombres - deux méthodes
function compareNumbers() {
    console.log("3. Comparaison de deux nombres:");
    
    let a = 4;
    let b = 3;
    
    console.log(`a = ${a}, b = ${b}`);
    
    // Méthode 1: if...else
    console.log("\nMéthode 1: if...else");
    if (a > b) {
        console.log(`${a} is greater than ${b}`);
    } else {
        console.log(`${a} is less than ${b}`);
    }
    
    // Méthode 2: opérateur ternaire
    console.log("\nMéthode 2: opérateur ternaire");
    let result = a > b ? `${a} is greater than ${b}` : `${a} is less than ${b}`;
    console.log(result);
    console.log();
}
compareNumbers();

// 4. Vérifier si un nombre est pair ou impair
function checkEvenOdd() {
    console.log("4. Vérification nombre pair/impair:");
    
    // Simulation avec différents nombres
    let testNumbers = [2, 9, 10, 7];
    
    testNumbers.forEach(number => {
        console.log(`Enter a number: ${number}`);
        if (number % 2 === 0) {
            console.log(`${number} is an even number`);
        } else {
            console.log(`${number} is an odd number.`);
        }
        console.log();
    });
}
checkEvenOdd();

console.log("\n=== NIVEAU 2 ===\n");

// 1. Système de notation
function gradeSystem() {
    console.log("1. Système de notation:");
    
    // Simulation avec différents scores
    let testScores = [95, 85, 75, 65, 55, 45];
    
    testScores.forEach(score => {
        console.log(`Score: ${score}`);
        let grade;
        
        if (score >= 80 && score <= 100) {
            grade = 'A';
        } else if (score >= 70 && score <= 89) {
            grade = 'B';
        } else if (score >= 60 && score <= 69) {
            grade = 'C';
        } else if (score >= 50 && score <= 59) {
            grade = 'D';
        } else if (score >= 0 && score <= 49) {
            grade = 'F';
        } else {
            grade = 'Score invalide';
        }
        
        console.log(`Grade: ${grade}`);
        console.log();
    });
}
gradeSystem();

// 2. Détermination de la saison
function determineSeason() {
    console.log("2. Détermination de la saison:");
    
    // Simulation avec différents mois
    let testMonths = ["September", "December", "March", "June", "OCTOBER", "january"];
    
    testMonths.forEach(month => {
        console.log(`Enter month: ${month}`);
        let normalizedMonth = month.toLowerCase();
        let season;
        
        if (normalizedMonth === "september" || normalizedMonth === "october" || normalizedMonth === "november") {
            season = "Autumn";
        } else if (normalizedMonth === "december" || normalizedMonth === "january" || normalizedMonth === "february") {
            season = "Winter";
        } else if (normalizedMonth === "march" || normalizedMonth === "april" || normalizedMonth === "may") {
            season = "Spring";
        } else if (normalizedMonth === "june" || normalizedMonth === "july" || normalizedMonth === "august") {
            season = "Summer";
        } else {
            season = "Mois invalide";
        }
        
        console.log(`The season is ${season}.`);
        console.log();
    });
}
determineSeason();

// 3. Jour de la semaine - weekend ou jour ouvré
function checkWeekday() {
    console.log("3. Vérification jour de la semaine:");
    
    // Simulation avec différents jours
    let testDays = ["Saturday", "saturDaY", "Friday", "FrIDAy", "Monday", "SUNDAY"];
    
    testDays.forEach(day => {
        console.log(`What is the day today? ${day}`);
        let normalizedDay = day.toLowerCase();
        
        if (normalizedDay === "saturday" || normalizedDay === "sunday") {
            // Capitaliser la première lettre pour l'affichage
            let capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
            console.log(`${capitalizedDay} is a weekend.`);
        } else if (["monday", "tuesday", "wednesday", "thursday", "friday"].includes(normalizedDay)) {
            let capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
            console.log(`${capitalizedDay} is a working day.`);
        } else {
            console.log("Jour invalide");
        }
        console.log();
    });
}
checkWeekday();

console.log("\n=== NIVEAU 3 ===\n");

// 1. Nombre de jours dans un mois (sans année bissextile)
function getDaysInMonth() {
    console.log("1. Nombre de jours dans un mois (année normale):");
    
    // Simulation avec différents mois
    let testMonths = ["January", "JANUARY", "February", "FEbruary", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    testMonths.forEach(month => {
        console.log(`Enter a month: ${month}`);
        let normalizedMonth = month.toLowerCase();
        let capitalizedMonth = month.charAt(0).toUpperCase() + month.slice(1).toLowerCase();
        let days;
        
        switch(normalizedMonth) {
            case "january":
            case "march":
            case "may":
            case "july":
            case "august":
            case "october":
            case "december":
                days = 31;
                break;
            case "april":
            case "june":
            case "september":
            case "november":
                days = 30;
                break;
            case "february":
                days = 28;
                break;
            default:
                days = "Mois invalide";
        }
        
        if (typeof days === "number") {
            console.log(`${capitalizedMonth} has ${days} days.`);
        } else {
            console.log(days);
        }
        console.log();
    });
}
getDaysInMonth();

// 2. Nombre de jours dans un mois avec année bissextile
function getDaysInMonthWithLeapYear() {
    console.log("2. Nombre de jours dans un mois avec année bissextile:");
    
    // Fonction pour vérifier si une année est bissextile
    function isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    }
    
    // Simulation avec différents mois et années
    let testCases = [
        { month: "February", year: 2024 }, // Année bissextile
        { month: "february", year: 2023 }, // Année normale
        { month: "FEBRUARY", year: 2020 }, // Année bissextile
        { month: "January", year: 2024 },
        { month: "April", year: 2024 }
    ];
    
    testCases.forEach(testCase => {
        let { month, year } = testCase;
        console.log(`Enter a month: ${month}`);
        console.log(`Enter a year: ${year}`);
        
        let normalizedMonth = month.toLowerCase();
        let capitalizedMonth = month.charAt(0).toUpperCase() + month.slice(1).toLowerCase();
        let days;
        
        switch(normalizedMonth) {
            case "january":
            case "march":
            case "may":
            case "july":
            case "august":
            case "october":
            case "december":
                days = 31;
                break;
            case "april":
            case "june":
            case "september":
            case "november":
                days = 30;
                break;
            case "february":
                days = isLeapYear(year) ? 29 : 28;
                break;
            default:
                days = "Mois invalide";
        }
        
        if (typeof days === "number") {
            console.log(`${capitalizedMonth} ${year} has ${days} days.`);
            if (normalizedMonth === "february") {
                console.log(`(${year} is ${isLeapYear(year) ? 'a leap year' : 'not a leap year'})`);
            }
        } else {
            console.log(days);
        }
        console.log();
    });
}
getDaysInMonthWithLeapYear();

// Fonction utilitaire pour les vraies interactions utilisateur
// (À utiliser dans un environnement avec prompt())
function realUserInteraction() {
    console.log("\n=== EXEMPLES AVEC PROMPT (pour environnement navigateur) ===");
    console.log(`
// Pour utiliser avec prompt() dans un navigateur:

// 1. Vérification âge pour conduire
let userAge = parseInt(prompt("Enter your age:"));
if (userAge >= 18) {
    console.log("You are old enough to drive.");
} else {
    console.log(\`You are left with \${18 - userAge} years to drive.\`);
}

// 2. Comparaison d'âges
let myAge = 25;
let yourAge = parseInt(prompt("Enter your age:"));
if (yourAge > myAge) {
    console.log(\`You are \${yourAge - myAge} years older than me.\`);
} else if (myAge > yourAge) {
    console.log(\`I am \${myAge - yourAge} years older than you.\`);
}

// 3. Nombre pair/impair
let number = parseInt(prompt("Enter a number:"));
if (number % 2 === 0) {
    console.log(\`\${number} is an even number\`);
} else {
    console.log(\`\${number} is an odd number.\`);
}

// 4. Saison
let month = prompt("Enter a month:").toLowerCase();
// ... logique de détermination de saison

// 5. Jour de la semaine
let day = prompt("What is the day today?").toLowerCase();
// ... logique de vérification weekend/jour ouvré
    `);
}
realUserInteraction();


/// JOUR 5 ////
console.log("=== EXERCICE NIVEAU 1 ===\n");

// 0. Déclarer un tableau vide
let emptyArray = [];
console.log("Tableau vide créé:", emptyArray);

// 1. Déclarer un tableau avec plus de 5 éléments
let numbers = [10, 20, 30, 40, 50, 60, 70];
console.log("\n1. Tableau numbers:", numbers);

// 2. Trouvez la longueur de votre tableau
console.log("2. Longueur du tableau:", numbers.length);

// 3. Obtenir le premier élément, l'élément du milieu et le dernier élément
let first = numbers[0];
let middle = numbers[Math.floor(numbers.length / 2)];
let last = numbers[numbers.length - 1];
console.log("3. Premier:", first, "Milieu:", middle, "Dernier:", last);

// 4. Déclarez un tableau appelé mixedDataTypes
let mixedDataTypes = ["Texte", 42, 3.14, true, null, undefined, {name: "objet"}];
console.log("4. mixedDataTypes longueur:", mixedDataTypes.length);
console.log("   Contenu:", mixedDataTypes);

// 5. Déclarez une variable de tableau nommée itCompanies
let itCompanies = ["Facebook", "Google", "Microsoft", "Apple", "IBM", "Oracle", "Amazon"];

// 6. Imprimer le tableau en utilisant console.log()
console.log("\n6. itCompanies:", itCompanies);

// 7. Imprimer le nombre d'entreprises dans le tableau
console.log("7. Nombre d'entreprises:", itCompanies.length);

// 8. Imprimer la première entreprise, la deuxième et la dernière entreprise
console.log("8. Première:", itCompanies[0], "Deuxième:", itCompanies[1], "Dernière:", itCompanies[itCompanies.length - 1]);

// 9. Imprimez chaque entreprise
console.log("9. Chaque entreprise:");
itCompanies.forEach(company => console.log("  -", company));

// 10. Changez le nom de chaque entreprise en majuscules
console.log("10. Entreprises en majuscules:");
itCompanies.forEach(company => console.log("  -", company.toUpperCase()));

// 11. Imprimez le tableau comme une phrase
let sentence = itCompanies.slice(0, -1).join(", ") + " et " + itCompanies[itCompanies.length - 1] + " sont de grandes entreprises informatiques.";
console.log("11.", sentence);

// 12. Vérifiez si une entreprise existe dans le tableau
let searchCompany = "Google";
if (itCompanies.includes(searchCompany)) {
    console.log("12.", searchCompany, "trouvée dans le tableau");
} else {
    console.log("12.", searchCompany, "introuvable");
}

// 13. Filtrer les entreprises qui ont plus d'un "o" sans la méthode de filtrage
console.log("13. Entreprises avec plus d'un 'o':");
for (let company of itCompanies) {
    let count = 0;
    for (let char of company.toLowerCase()) {
        if (char === 'o') count++;
    }
    if (count > 1) {
        console.log("  -", company, "(" + count + " 'o')");
    }
}

// 14. Trier le tableau à l'aide de la méthode sort()
let sortedCompanies = [...itCompanies].sort();
console.log("14. Tableau trié:", sortedCompanies);

// 15. Inverser le tableau en utilisant la méthode reverse()
let reversedCompanies = [...itCompanies].reverse();
console.log("15. Tableau inversé:", reversedCompanies);

// 16. Découpez les 3 premières entreprises du tableau
let firstThree = itCompanies.slice(0, 3);
console.log("16. 3 premières:", firstThree);

// 17. Découpez les 3 dernières entreprises du tableau
let lastThree = itCompanies.slice(-3);
console.log("17. 3 dernières:", lastThree);

// 18. Éliminez la ou les entreprises informatiques intermédiaires du tableau
let withoutMiddle = [...itCompanies];
withoutMiddle.splice(Math.floor(withoutMiddle.length / 2), 1);
console.log("18. Sans le milieu:", withoutMiddle);

// 19. Retirer la première entreprise informatique du tableau
let withoutFirst = [...itCompanies];
withoutFirst.shift();
console.log("19. Sans la première:", withoutFirst);

// 20. Supprimez la ou les entreprises informatiques intermédiaires du tableau
let withoutMiddle2 = [...itCompanies];
withoutMiddle2.splice(Math.floor(withoutMiddle2.length / 2), 1);
console.log("20. Sans le milieu (répété):", withoutMiddle2);

// 21. Supprimer la dernière entreprise informatique du tableau
let withoutLast = [...itCompanies];
withoutLast.pop();
console.log("21. Sans la dernière:", withoutLast);

// 22. Supprimer toutes les sociétés informatiques
let emptyCompanies = [];
console.log("22. Toutes les entreprises supprimées:", emptyCompanies);

console.log("\n=== EXERCICE NIVEAU 2 ===\n");

// 1. Créer des fichiers séparés (simulation)
let countries = ["Afghanistan", "Albania", "Algeria", "Andorra", "Angola"];
let webTechs = ["HTML", "CSS", "JavaScript", "React", "Redux", "Node", "MongoDB"];
console.log("1. Tableaux countries et webTechs créés (simulation de fichiers séparés)");

// 2. Supprimez d'abord toutes les ponctuations et changez la chaîne en tableau
let text = 'I love teaching and empowering people. I teach HTML, CSS, JS, React, Python.';
let words = text.replace(/[^\w\s]/g, '').split(' ');
console.log("2. words:", words);
console.log("   words.length:", words.length);

// 3. Dans le panier suivant, ajoutez, supprimez et modifiez des articles
const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey'];
console.log("3. Panier initial:", shoppingCart);

// 4. Ajoutez « Viande » au début si elle n'a pas déjà été ajoutée
if (!shoppingCart.includes('Meat')) {
    shoppingCart.unshift('Meat');
}
console.log("4. Après ajout de Meat:", shoppingCart);

// 5. Ajoutez du sucre à la fin s'il n'a pas déjà été ajouté
if (!shoppingCart.includes('Sugar')) {
    shoppingCart.push('Sugar');
}
console.log("5. Après ajout de Sugar:", shoppingCart);

// 6. Supprimez « Miel » si vous êtes allergique au miel
let honeyIndex = shoppingCart.indexOf('Honey');
if (honeyIndex !== -1) {
    shoppingCart.splice(honeyIndex, 1);
}
console.log("6. Après suppression de Honey:", shoppingCart);

// 7. Modifier Thé en « Thé vert »
let teaIndex = shoppingCart.indexOf('Tea');
if (teaIndex !== -1) {
    shoppingCart[teaIndex] = 'Green Tea';
}
console.log("7. Après modification du thé:", shoppingCart);

// 8. Vérifiez si « Éthiopie » existe dans le tableau countries
if (countries.includes('Ethiopia')) {
    console.log("8. ÉTHIOPIE");
} else {
    countries.push('Ethiopia');
    console.log("8. Éthiopie ajoutée aux pays:", countries);
}

// 9. Dans le tableau webTechs, vérifiez si Sass existe
if (webTechs.includes('Sass')) {
    console.log("9. Sass est un prétraitement CSS");
} else {
    webTechs.push('Sass');
    console.log("9. Sass ajouté:", webTechs);
}

// 10. Concaténez les deux variables suivantes
const frontEnd = ['HTML', 'CSS', 'JS', 'React', 'Redux'];
const backEnd = ['Node','Express', 'MongoDB'];
const fullStack = frontEnd.concat(backEnd);
console.log("10. fullStack:", fullStack);

console.log("\n=== EXERCICE NIVEAU 3 ===\n");

// 1. Voici un tableau de 10 étudiants âgés de :
const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];

// Trier le tableau et trouver l'âge minimum et maximum
let sortedAges = [...ages].sort((a, b) => a - b);
let minAge = sortedAges[0];
let maxAge = sortedAges[sortedAges.length - 1];
console.log("1. Âges triés:", sortedAges);
console.log("   Âge minimum:", minAge, "Âge maximum:", maxAge);

// Trouvez l'âge médian
let median;
if (sortedAges.length % 2 === 0) {
    median = (sortedAges[sortedAges.length / 2 - 1] + sortedAges[sortedAges.length / 2]) / 2;
} else {
    median = sortedAges[Math.floor(sortedAges.length / 2)];
}
console.log("   Âge médian:", median);

// Trouvez l'âge moyen
let average = ages.reduce((sum, age) => sum + age, 0) / ages.length;
console.log("   Âge moyen:", average);

// Trouver la plage d'âges
let range = maxAge - minAge;
console.log("   Plage d'âges:", range);

// Comparez (min - moyenne) et (max - moyenne)
let minDiff = Math.abs(minAge - average);
let maxDiff = Math.abs(maxAge - average);
console.log("   |min - moyenne|:", minDiff);
console.log("   |max - moyenne|:", maxDiff);

// Découpez les dix premiers pays du tableau des pays (simulation avec plus de pays)
let allCountries = ["Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas"];
let firstTenCountries = allCountries.slice(0, 10);
console.log("   10 premiers pays:", firstTenCountries);

// Trouver le(s) pays du milieu dans le tableau des pays
let middleIndex = Math.floor(allCountries.length / 2);
let middleCountries;
if (allCountries.length % 2 === 0) {
    middleCountries = [allCountries[middleIndex - 1], allCountries[middleIndex]];
} else {
    middleCountries = [allCountries[middleIndex]];
}
console.log("   Pays du milieu:", middleCountries);

// Divisez le tableau des pays en deux tableaux égaux
let halfLength = Math.ceil(allCountries.length / 2);
let firstHalf = allCountries.slice(0, halfLength);
let secondHalf = allCountries.slice(halfLength);
console.log("   Première moitié:", firstHalf);
console.log("   Deuxième moitié:", secondHalf);


/// JOUR 6 ///
// Données de base
const countries = [
  'Albania',
  'Bolivia',
  'Canada',
  'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya'
];

const webTechs = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Redux',
  'Node',
  'MongoDB'
];

const mernStack = ['MongoDB', 'Express', 'React', 'Node'];

console.log('=== EXERCICES NIVEAU 1 ===\n');

// 1. Itérer de 0 à 10 avec for
console.log('1. Itération de 0 à 10:');
console.log('Avec for:');
for (let i = 0; i <= 10; i++) {
  console.log(i);
}

console.log('Avec while:');
let i = 0;
while (i <= 10) {
  console.log(i);
  i++;
}

console.log('Avec do...while:');
let j = 0;
do {
  console.log(j);
  j++;
} while (j <= 10);

// 2. Itérer de 10 à 0
console.log('\n2. Itération de 10 à 0:');
console.log('Avec for:');
for (let i = 10; i >= 0; i--) {
  console.log(i);
}

console.log('Avec while:');
let k = 10;
while (k >= 0) {
  console.log(k);
  k--;
}

console.log('Avec do...while:');
let l = 10;
do {
  console.log(l);
  l--;
} while (l >= 0);

// 3. Itérer de 0 à n
console.log('\n3. Itération de 0 à n (exemple n=5):');
const n = 5;
for (let i = 0; i <= n; i++) {
  console.log(i);
}

// 4. Modèle avec #
console.log('\n4. Modèle avec #:');
for (let i = 1; i <= 7; i++) {
  console.log('#'.repeat(i));
}

// 5. Table de multiplication
console.log('\n5. Table de multiplication:');
for (let i = 0; i <= 10; i++) {
  console.log(`${i} x ${i} = ${i * i}`);
}

// 6. Table avec i, i^2, i^3
console.log('\n6. Table i, i^2, i^3:');
console.log(' i    i^2   i^3');
for (let i = 0; i <= 10; i++) {
  console.log(`${i.toString().padStart(2)} ${(i**2).toString().padStart(6)} ${(i**3).toString().padStart(6)}`);
}

// 7. Nombres pairs de 0 à 100
console.log('\n7. Nombres pairs de 0 à 100:');
for (let i = 0; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 8. Nombres impairs de 0 à 100
console.log('\n8. Nombres impairs de 0 à 100:');
for (let i = 0; i <= 100; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

// 9. Nombres premiers de 0 à 100
console.log('\n9. Nombres premiers de 0 à 100:');
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

for (let i = 0; i <= 100; i++) {
  if (isPrime(i)) {
    console.log(i);
  }
}

// 10. Somme de tous les nombres de 0 à 100
console.log('\n10. Somme de tous les nombres de 0 à 100:');
let sum = 0;
for (let i = 0; i <= 100; i++) {
  sum += i;
}
console.log(`The sum of all numbers from 0 to 100 is ${sum}.`);

// 11. Somme des pairs et impairs
console.log('\n11. Somme des pairs et impairs:');
let evenSum = 0;
let oddSum = 0;
for (let i = 0; i <= 100; i++) {
  if (i % 2 === 0) {
    evenSum += i;
  } else {
    oddSum += i;
  }
}
console.log(`The sum of all evens from 0 to 100 is ${evenSum}. And the sum of all odds from 0 to 100 is ${oddSum}.`);

// 12. Tableau des sommes pairs et impairs
console.log('\n12. Tableau des sommes:');
console.log([evenSum, oddSum]);

// 13. Tableau de 5 nombres aléatoires
console.log('\n13. Tableau de 5 nombres aléatoires:');
const randomNumbers = [];
for (let i = 0; i < 5; i++) {
  randomNumbers.push(Math.floor(Math.random() * 100));
}
console.log(randomNumbers);

// 14. Tableau de 5 nombres aléatoires uniques
console.log('\n14. Tableau de 5 nombres aléatoires uniques:');
const uniqueRandomNumbers = [];
while (uniqueRandomNumbers.length < 5) {
  const randomNum = Math.floor(Math.random() * 100);
  if (!uniqueRandomNumbers.includes(randomNum)) {
    uniqueRandomNumbers.push(randomNum);
  }
}
console.log(uniqueRandomNumbers);

// 15. Identifiant aléatoire de 6 caractères
console.log('\n15. Identifiant aléatoire de 6 caractères:');
function generateRandomId(length) {
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}
console.log(generateRandomId(6));

console.log('\n=== EXERCICES NIVEAU 2 ===\n');

// 1. Identifiant avec longueur variable
console.log('1. Identifiants de longueurs variables:');
console.log(generateRandomId(14));
console.log(generateRandomId(24));

// 2. Nombre hexadécimal aléatoire
console.log('\n2. Couleur hexadécimale aléatoire:');
function generateRandomHex() {
  return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
}
console.log(generateRandomHex());

// 3. Couleur RGB aléatoire
console.log('\n3. Couleur RGB aléatoire:');
function generateRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}
console.log(generateRandomRGB());

// 4. Pays en majuscules
console.log('\n4. Pays en majuscules:');
const upperCaseCountries = countries.map(country => country.toUpperCase());
console.log(upperCaseCountries);

// 5. Longueurs des pays
console.log('\n5. Longueurs des pays:');
const countryLengths = countries.map(country => country.length);
console.log(countryLengths);

// 6. Tableau de tableaux [pays, code, longueur]
console.log('\n6. Tableau de tableaux [pays, code, longueur]:');
const countryDetails = countries.map(country => [
  country,
  country.slice(0, 3).toUpperCase(),
  country.length
]);
console.log(countryDetails);

// 7. Pays contenant "land"
console.log('\n7. Pays contenant "land":');
const landCountries = countries.filter(country => 
  country.toLowerCase().includes('land')
);
if (landCountries.length > 0) {
  console.log(landCountries);
} else {
  console.log('Tous ces pays sont sans terre');
}

// 8. Pays se terminant par "ia"
console.log('\n8. Pays se terminant par "ia":');
const iaCountries = countries.filter(country => 
  country.toLowerCase().endsWith('ia')
);
if (iaCountries.length > 0) {
  console.log(iaCountries);
} else {
  console.log('Voici les pays se terminant sans ia');
}

// 9. Pays avec le plus de caractères
console.log('\n9. Pays avec le plus de caractères:');
let longestCountry = countries[0];
for (let country of countries) {
  if (country.length > longestCountry.length) {
    longestCountry = country;
  }
}
console.log(longestCountry);

// 10. Pays avec exactement 5 caractères
console.log('\n10. Pays avec exactement 5 caractères:');
const fiveCharCountries = countries.filter(country => country.length === 5);
console.log(fiveCharCountries);

// 11. Mot le plus long dans webTechs
console.log('\n11. Mot le plus long dans webTechs:');
let longestTech = webTechs[0];
for (let tech of webTechs) {
  if (tech.length > longestTech.length) {
    longestTech = tech;
  }
}
console.log(longestTech);

// 12. WebTechs avec longueurs
console.log('\n12. WebTechs avec longueurs:');
const webTechsWithLength = webTechs.map(tech => [tech, tech.length]);
console.log(webTechsWithLength);

// 13. Acronyme MERN
console.log('\n13. Acronyme MERN:');
const mernAcronym = mernStack.map(tech => tech[0]).join('');
console.log(mernAcronym);

// 14. Parcourir tableau avec boucle
console.log('\n14. Parcourir ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"]:');
const techArray = ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"];
for (let tech of techArray) {
  console.log(tech);
}

// 15. Inverser tableau de fruits sans reverse()
console.log('\n15. Inverser tableau de fruits:');
const fruits = ['banane', 'orange', 'mangue', 'citron'];
const reversedFruits = [];
for (let i = fruits.length - 1; i >= 0; i--) {
  reversedFruits.push(fruits[i]);
}
console.log(reversedFruits);

// 16. Imprimer tous les éléments de fullStack
console.log('\n16. Éléments de fullStack:');
const fullStack = [
  ['HTML', 'CSS', 'JS', 'React'],
  ['Node', 'Express', 'MongoDB']
];

for (let stack of fullStack) {
  for (let tech of stack) {
    console.log(tech.toUpperCase());
  }
}

console.log('\n=== EXERCICES NIVEAU 3 ===\n');

// 1. Copier le tableau des pays
console.log('1. Copie du tableau des pays:');
const countriesCopy = [...countries];
console.log('Original:', countries);
console.log('Copie:', countriesCopy);

// 2. Trier la copie
console.log('\n2. Tableau des pays trié:');
const sortedCountries = [...countries].sort();
console.log(sortedCountries);

// 3. Trier webTechs et mernStack
console.log('\n3. WebTechs et MERN triés:');
const sortedWebTechs = [...webTechs].sort();
const sortedMernStack = [...mernStack].sort();
console.log('WebTechs trié:', sortedWebTechs);
console.log('MERN trié:', sortedMernStack);

// 4. Pays contenant "land"
console.log('\n4. Pays contenant "land":');
const landCountriesLevel3 = countries.filter(country => 
  country.toLowerCase().includes('land')
);
console.log(landCountriesLevel3);

// 5. Pays avec le plus de caractères
console.log('\n5. Pays avec le plus de caractères:');
const longestCountryLevel3 = countries.reduce((longest, current) => 
  current.length > longest.length ? current : longest
);
console.log(longestCountryLevel3);

// 6. Pays avec exactement 4 caractères
console.log('\n6. Pays avec exactement 4 caractères:');
const fourCharCountries = countries.filter(country => country.length === 4);
console.log(fourCharCountries);

// 7. Pays avec deux mots ou plus
console.log('\n7. Pays avec deux mots ou plus:');
const multiWordCountries = countries.filter(country => country.includes(' '));
console.log(multiWordCountries);

// 8. Inverser et mettre en majuscules
console.log('\n8. Pays inversés en majuscules:');
const reversedUpperCaseCountries = [...countries].reverse().map(country => country.toUpperCase());
console.log(reversedUpperCaseCountries);


/// JOUR 7 ///
// ============================================
// EXERCICES JAVASCRIPT - SOLUTIONS COMPLÈTES
// ============================================

// ==========================================
// NIVEAU 1 - Fonctions de Base
// ==========================================

// 1. Fonction fullName sans paramètres
function fullName() {
    console.log("Jean Dupont");
}

// 2. Fonction fullName avec paramètres
function fullName(firstName, lastName) {
    return firstName + " " + lastName;
}

// 3. Addition de deux nombres
function addNumbers(a, b) {
    return a + b;
}

// 4. Aire d'un rectangle
function areaOfRectangle(length, width) {
    return length * width;
}

// 5. Périmètre d'un rectangle
function perimeterOfRectangle(length, width) {
    return 2 * (length + width);
}

// 6. Volume d'un prisme rectangulaire
function volumeOfRectPrism(length, width, height) {
    return length * width * height;
}

// 7. Aire d'un cercle
function areaOfCircle(r) {
    return Math.PI * r * r;
}

// 8. Circonférence d'un cercle
function circumOfCircle(r) {
    return 2 * Math.PI * r;
}

// 9. Densité d'une substance
function density(mass, volume) {
    return mass / volume;
}

// 10. Vitesse d'un objet
function speed(distance, time) {
    return distance / time;
}

// 11. Poids d'une substance
function weight(mass, gravity) {
    return mass * gravity;
}

// 12. Conversion Celsius vers Fahrenheit
function convertCelsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// 13. Calcul de l'IMC et classification
function calculateBMI(weight, height) {
    const bmi = weight / (height * height);
    let category;
    
    if (bmi < 18.5) {
        category = "Insuffisance pondérale";
    } else if (bmi <= 24.9) {
        category = "Poids normal";
    } else if (bmi <= 29.9) {
        category = "Surpoids";
    } else {
        category = "Obèse";
    }
    
    return `IMC: ${bmi.toFixed(1)} - ${category}`;
}

// 14. Vérifier la saison
function checkSeason(month) {
    month = month.toLowerCase();
    switch(month) {
        case 'décembre':
        case 'janvier':
        case 'février':
            return 'Hiver';
        case 'mars':
        case 'avril':
        case 'mai':
            return 'Printemps';
        case 'juin':
        case 'juillet':
        case 'août':
            return 'Été';++
        case 'septembre':
        case 'octobre':
        case 'novembre':
            return 'Automne';
        default:
            return 'Mois invalide';
    }
}

// 15. Trouver le maximum sans Math.max
function findMax(a, b, c) {
    if (a >= b && a >= c) return a;
    if (b >= a && b >= c) return b;
    return c;
}

// ==========================================
// NIVEAU 2 - Fonctions Intermédiaires
// ==========================================

// 1. Équation linéaire: ax + by + c = 0
function solveLinEquation(a, b, c, x, y) {
    return a * x + b * y + c;
}

// 2. Équation quadratique: ax² + bx + c = 0
function solveQuadEquation(a = 0, b = 0, c = 0) {
    if (a === 0 && b === 0 && c === 0) return {0}
    if (a === 0) return 'Équation linéaire, pas quadratique';
    
    const discriminant = b * b - 4 * a * c;
    
    if (discriminant > 0) {
        const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        return new Set([x1, x2]);
    } else if (discriminant === 0) {
        const x = -b / (2 * a);
        return new Set([x]);
    } else {
        return 'Pas de solution réelle';
    }
}

// 3. Afficher un tableau
function printArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}

// 4. Afficher date et heure
function showDateTime() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    console.log(`${day}/${month}/${year} ${hours}:${minutes}`);
}

// 5. Échanger des valeurs
function swapValues(x, y) {
    console.log(`x => ${y}, y => ${x}`);
    return [y, x];
}

// 6. Inverser un tableau
function reverseArray(arr) {
    const reversed = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    return reversed;
}

// 7. Capitaliser un tableau
function capitalizeArray(arr) {
    return arr.map(item => 
        typeof item === 'string' ? item.toUpperCase() : item
    );
}

// 8. Ajouter un élément
function addItem(arr, item) {
    const newArr = [...arr];
    newArr.push(item);
    return newArr;
}

// 9. Supprimer un élément par index
function removeItem(arr, index) {
    const newArr = [...arr];
    newArr.splice(index, 1);
    return newArr;
}

// 10. Somme des nombres dans une plage
function sumOfNumbers(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

// 11. Somme des nombres impairs
function sumOfOdds(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 !== 0) {
            sum += i;
        }
    }
    return sum;
}

// 12. Somme des nombres pairs
function sumOfEvens(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}

// 13. Compter pairs et impairs
function evensAndOdds(n) {
    let evens = 0, odds = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) evens++;
        else odds++;
    }
    console.log(`The number of odds are ${odds}.`);
    console.log(`The number of evens are ${evens}.`);
}

// 14. Somme d'arguments variables
function sum(...args) {
    return args.reduce((total, num) => total + num, 0);
}

// 15. Générer une IP aléatoire
function randomUserIp() {
    return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
}

// 16. Générer une adresse MAC aléatoire
function randomMacAddress() {
    const hex = '0123456789ABCDEF';
    let mac = '';
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 2; j++) {
            mac += hex[Math.floor(Math.random() * 16)];
        }
        if (i < 5) mac += ':';
    }
    return mac;
}

// 17. Générer un nombre hexadécimal aléatoire
function randomHexaNumberGenerator() {
    const hex = '0123456789abcdef';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
}

// 18. Générer un ID utilisateur
function userIdGenerator() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    for (let i = 0; i < 7; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
    }
    return id;
}

// ==========================================
// NIVEAU 3 - Fonctions Avancées
// ==========================================

// 1. Générateur d'ID utilisateur personnalisé
function userIdGeneratedByUser() {
    // Simulation avec des valeurs par défaut (au lieu de prompt)
    const numberOfCharacters = 16; // prompt("Nombre de caractères:");
    const numberOfIds = 5; // prompt("Nombre d'IDs:");
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    
    for (let i = 0; i < numberOfIds; i++) {
        let id = '';
        for (let j = 0; j < numberOfCharacters; j++) {
            id += chars[Math.floor(Math.random() * chars.length)];
        }
        result += id + '\n';
    }
    return result;
}

// 2. Générateur de couleur RGB
function rgbColorGenerator() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

// 3. Tableau de couleurs hexadécimales
function arrayOfHexaColors(n) {
    const colors = [];
    for (let i = 0; i < n; i++) {
        colors.push(randomHexaNumberGenerator());
    }
    return colors;
}

// 4. Tableau de couleurs RGB
function arrayOfRgbColors(n) {
    const colors = [];
    for (let i = 0; i < n; i++) {
        colors.push(rgbColorGenerator());
    }
    return colors;
}

// 5. Convertir Hexa en RGB
function convertHexaToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r},${g},${b})`;
}

// 6. Convertir RGB en Hexa
function convertRgbToHexa(rgb) {
    const match = rgb.match(/\d+/g);
    const r = parseInt(match[0]).toString(16).padStart(2, '0');
    const g = parseInt(match[1]).toString(16).padStart(2, '0');
    const b = parseInt(match[2]).toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
}

// 7. Générer des couleurs
function generateColors(type, count) {
    if (count === 1) {
        return type === 'hexa' ? randomHexaNumberGenerator() : rgbColorGenerator();
    }
    return type === 'hexa' ? arrayOfHexaColors(count) : arrayOfRgbColors(count);
}

// 8. Mélanger un tableau
function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 9. Factorielle
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// 10. Vérifier si vide
function isEmpty(value) {
    return value === null || value === undefined || 
           (typeof value === 'string' && value.trim() === '') ||
           (Array.isArray(value) && value.length === 0) ||
           (typeof value === 'object' && Object.keys(value).length === 0);
}

// 11. Somme des éléments d'un tableau
function sumOfArrayItems(arr) {
    if (!Array.isArray(arr)) return 'Paramètre invalide';
    
    for (let item of arr) {
        if (typeof item !== 'number') {
            return 'Tous les éléments doivent être des nombres';
        }
    }
    return arr.reduce((sum, item) => sum + item, 0);
}

// 12. Moyenne d'un tableau
function average(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 'Tableau invalide';
    
    for (let item of arr) {
        if (typeof item !== 'number') {
            return 'Tous les éléments doivent être des nombres';
        }
    }
    return arr.reduce((sum, item) => sum + item, 0) / arr.length;
}

// 13. Modifier le 5ème élément
function modifyArray(arr) {
    if (arr.length < 5) return 'Not Found';
    
    const modified = [...arr];
    modified[4] = modified[4].toUpperCase();
    return modified;
}

// 14. Vérifier si un nombre est premier
function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}

// 15. Vérifier si tous les éléments sont uniques
function areAllUnique(arr) {
    return new Set(arr).size === arr.length;
}

// 16. Vérifier si tous les éléments sont du même type
function areAllSameType(arr) {
    if (arr.length === 0) return true;
    const firstType = typeof arr[0];
    return arr.every(item => typeof item === firstType);
}

// 17. Valider un nom de variable JavaScript
function isValidVariable(variableName) {
    // Regex pour un nom de variable JavaScript valide
    const regex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
    return regex.test(variableName) && !isKeyword(variableName);
}

function isKeyword(word) {
    const keywords = ['break', 'case', 'catch', 'continue', 'default', 'delete', 'do', 'else', 'finally', 'for', 'function', 'if', 'in', 'instanceof', 'new', 'return', 'switch', 'this', 'throw', 'try', 'typeof', 'var', 'void', 'while', 'with', 'class', 'const', 'let'];
    return keywords.includes(word);
}

// 18. Sept nombres aléatoires uniques
function sevenRandomNumbers() {
    const numbers = new Set();
    while (numbers.size < 7) {
        numbers.add(Math.floor(Math.random() * 10));
    }
    return Array.from(numbers);
}

// 19. Inverser un tableau de pays
function reverseCountries(countries) {
    const copy = [...countries];
    return copy.reverse();
}

// ==========================================
// EXEMPLES D'UTILISATION
// ==========================================

console.log("=== EXEMPLES D'UTILISATION ===");
console.log("1. fullName('Jean', 'Dupont'):", fullName('Jean', 'Dupont'));
console.log("2. addNumbers(5, 3):", addNumbers(5, 3));
console.log("3. areaOfRectangle(5, 4):", areaOfRectangle(5, 4));
console.log("4. calculateBMI(70, 1.75):", calculateBMI(70, 1.75));
console.log("5. checkSeason('janvier'):", checkSeason('janvier'));
console.log("6. findMax(0, 10, 5):", findMax(0, 10, 5));
console.log("7. reverseArray([1, 2, 3, 4, 5]):", reverseArray([1, 2, 3, 4, 5]));
console.log("8. sum(1, 2, 3, 4):", sum(1, 2, 3, 4));
console.log("9. randomHexaNumberGenerator():", randomHexaNumberGenerator());
console.log("10. generateColors('hexa', 3):", generateColors('hexa', 3));
console.log("11. factorial(5):", factorial(5));
console.log("12. isPrime(17):", isPrime(17));
console.log("13. sevenRandomNumbers():", sevenRandomNumbers());


/// JOUR 8 ///
// NIVEAU 1 //
// 1. Créez un objet vide appelé chien
const chien = {};
console.log(chien);

// 2. Ajoutez des propriétés
chien.nom = "Rex";
chien.pattes = 4;
chien.couleur = "marron";
chien.age = 3;
chien.aboiement = function() {
  return "ouaf ouaf";
};

console.log(chien);

// 3. Obtenez les propriétés
console.log("Nom :", chien.nom);
console.log("Pattes :", chien.pattes);
console.log("Couleur :", chien.couleur);
console.log("Âge :", chien.age);
console.log("Aboiement :", chien.aboiement());

// 4. Nouvelles propriétés
chien.race = "Berger Allemand";
chien.getDogInfo = function() {
  return `${this.nom}, ${this.age} ans, ${this.couleur}, race: ${this.race}`;
};

console.log(chien.getDogInfo());

// NIVEAU 2 //
const users = {
  Alex: {
    email: "alex@alex.com",
    skills: ["HTML", "CSS", "JavaScript"],
    age: 20,
    isLoggedIn: false,
    points: 30
  },
  Asab: {
    email: "asab@asab.com",
    skills: ["HTML", "CSS", "JavaScript", "Redux", "MongoDB", "Express", "React", "Node"],
    age: 25,
    isLoggedIn: false,
    points: 50
  },
  Brook: {
    email: "daniel@daniel.com",
    skills: ["HTML", "CSS", "JavaScript", "React", "Redux"],
    age: 30,
    isLoggedIn: true,
    points: 50
  },
  Daniel: {
    email: "daniel@alex.com",
    skills: ["HTML", "CSS", "JavaScript", "Python"],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  John: {
    email: "john@john.com",
    skills: ["HTML", "CSS", "JavaScript", "React", "Redux", "Node.js"],
    age: 20,
    isLoggedIn: true,
    points: 50
  },
  Thomas: {
    email: "thomas@thomas.com",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  Paul: {
    email: "paul@paul.com",
    skills: ["HTML", "CSS", "JavaScript", "MongoDB", "Express", "React", "Node"],
    age: 20,
    isLoggedIn: false,
    points: 40
  }
};

// 1. Trouver la personne avec le plus de compétences
let userWithMostSkills = null;
let maxSkills = 0;

for (let user in users) {
  if (users[user].skills.length > maxSkills) {
    maxSkills = users[user].skills.length;
    userWithMostSkills = user;
  }
}
console.log("Utilisateur avec le plus de compétences:", userWithMostSkills);

// 2. Compter utilisateurs connectés et ceux avec >50 points
let loggedInCount = 0;
let pointsOver50Count = 0;

for (let user in users) {
  if (users[user].isLoggedIn) loggedInCount++;
  if (users[user].points >= 50) pointsOver50Count++;
}
console.log("Connectés:", loggedInCount);
console.log("Points >= 50:", pointsOver50Count);

// 3. Trouver développeurs MERN (MongoDB, Express, React, Node)
console.log("Développeurs MERN:");
for (let user in users) {
  let skills = users[user].skills;
  if (skills.includes("MongoDB") && skills.includes("Express") && skills.includes("React") && skills.includes("Node")) {
    console.log(user);
  }
}

// 4. Ajouter votre nom sans modifier l’objet original
const newUsers = { ...users, Franck: { email: "franck@exemple.com", skills: ["HTML", "CSS"], age: 22, isLoggedIn: false, points: 10 } };
console.log(newUsers);

// 5. Obtenir toutes les clés
console.log(Object.keys(users));

// 6. Obtenir toutes les valeurs
console.log(Object.values(users));

// 7. Objet pays
const country = {
  name: "Côte d'Ivoire",
  capital: "Yamoussoukro",
  population: 26380000,
  languages: ["Français"]
};
console.log(`${country.name}, capitale: ${country.capital}, population: ${country.population}, langues: ${country.languages.join(", ")}`);


// NIVEAU 3 //
// 1. Objet personAccount
const personAccount = {
  firstName: "Franck",
  lastName: "Kongo",
  incomes: [{ desc: "Salaire", amount: 2000 }, { desc: "Business", amount: 500 }],
  expenses: [{ desc: "Loyer", amount: 600 }, { desc: "Courses", amount: 200 }],

  totalIncome() {
    return this.incomes.reduce((acc, cur) => acc + cur.amount, 0);
  },
  totalExpense() {
    return this.expenses.reduce((acc, cur) => acc + cur.amount, 0);
  },
  accountInfo() {
    return `${this.firstName} ${this.lastName}, Incomes: ${this.totalIncome()}, Expenses: ${this.totalExpense()}`;
  },
  addIncome(desc, amount) {
    this.incomes.push({ desc, amount });
  },
  addExpense(desc, amount) {
    this.expenses.push({ desc, amount });
  },
  accountBalance() {
    return this.totalIncome() - this.totalExpense();
  }
};
console.log(personAccount.accountInfo());
console.log("Balance:", personAccount.accountBalance());


// 2. SIGNUP & SIGNIN
const usersDB = [
  { _id: 'ab12ex', username: 'Alex', email: 'alex@alex.com', password: '123123', createdAt:'08/01/2020 9:00 AM', isLoggedIn: false },
  { _id: 'fg12cy', username: 'Asab', email: 'asab@asab.com', password: '123456', createdAt:'08/01/2020 9:30 AM', isLoggedIn: true },
  { _id: 'zwf8md', username: 'Brook', email: 'brook@brook.com', password: '123111', createdAt:'08/01/2020 9:45 AM', isLoggedIn: true },
  { _id: 'eefamr', username: 'Martha', email: 'martha@martha.com', password: '123222', createdAt:'08/01/2020 9:50 AM', isLoggedIn: false },
  { _id: 'ghderc', username: 'Thomas', email: 'thomas@thomas.com', password: '123333', createdAt:'08/01/2020 10:00 AM', isLoggedIn: false }
];

function signUp(newUser) {
  const exists = usersDB.some(user => user.email === newUser.email);
  if (exists) {
    console.log("Utilisateur existe déjà !");
  } else {
    usersDB.push(newUser);
    console.log("Inscription réussie !");
  }
}

function signIn(email, password) {
  const user = usersDB.find(user => user.email === email && user.password === password);
  if (user) {
    user.isLoggedIn = true;
    console.log("Connexion réussie :", user.username);
  } else {
    console.log("Identifiants incorrects !");
  }
}

// Exemple
signUp({ _id: 'xx11yy', username: 'Franck', email: 'franck@exemple.com', password: '0000', createdAt:'09/17/2025 10:00 AM', isLoggedIn: false });
signIn('franck@exemple.com', '0000');


// 3. PRODUITS
const products = [
  { _id: 'eedfcf', name: 'mobile phone', description: 'Huawei Honor', price: 200, ratings: [ { userId: 'fg12cy', rate: 5 }, { userId: 'zwf8md', rate: 4.5 } ], likes: [] },
  { _id: 'aegfal', name: 'Laptop', description: 'MacPro: System Darwin', price: 2500, ratings: [], likes: ['fg12cy'] },
  { _id: 'hedfcg', name: 'TV', description: 'Smart TV:Procaster', price: 400, ratings: [ { userId: 'fg12cy', rate: 5 } ], likes: ['fg12cy'] }
];

// a. Ajouter une évaluation
function rateProduct(productId, userId, rate) {
  const product = products.find(p => p._id === productId);
  if (product) {
    product.ratings.push({ userId, rate });
    console.log("Évaluation ajoutée !");
  }
}

// b. Calculer la moyenne
function averageRating(productId) {
  const product = products.find(p => p._id === productId);
  if (product && product.ratings.length > 0) {
    let sum = product.ratings.reduce((acc, cur) => acc + cur.rate, 0);
    return sum / product.ratings.length;
  }
  return 0;
}

// c. Aimer/Désaimer produit
function likeProduct(productId, userId) {
  const product = products.find(p => p._id === productId);
  if (product) {
    if (product.likes.includes(userId)) {
      product.likes = product.likes.filter(id => id !== userId);
      console.log("Produit désaimé");
    } else {
      product.likes.push(userId);
      console.log("Produit aimé");
    }
  }
}

// Exemple
rateProduct("eedfcf", "ab12ex", 4);
console.log("Moyenne:", averageRating("eedfcf"));
likeProduct("aegfal", "ab12ex");
likeProduct("aegfal", "fg12cy");


//// JOUR 9 ////
 
/// Niveau 1 ///
// Utilisez forEach pour console.log 
countries.forEach(printElement); // chaque pays
names.forEach(printElement);     // chaque nom
numbers.forEach(printElement);   // chaque nombre

//Utilisez la carte 
//// Pays en majuscules
const countriesUpper = countries.map(country => country.toUpperCase());
console.log(countriesUpper);

// Longueur des pays
const countriesLength = countries.map(country => country.length);
console.log(countriesLength);

// Nombres au carré
const squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers);

// Noms en majuscules
const namesUpper = names.map(name => name.toUpperCase());
console.log(namesUpper);

// Mapper produits vers leurs prix
const productPrices = products.map(p => p.price);
console.log(productPrices);

//Utilisez le filtre
// Pays contenant "land"
const landCountries = countries.filter(c => c.toLowerCase().includes('land'));
console.log(landCountries);

// Pays avec 6 caractères
const sixCharCountries = countries.filter(c => c.length === 6);
console.log(sixCharCountries);

// Pays avec 6 lettres et plus
const longCountries = countries.filter(c => c.length >= 6);
console.log(longCountries);

// Pays commençant par "E"
const eCountries = countries.filter(c => c.startsWith('E'));
console.log(eCountries);

// Filtrer uniquement les prix valides
const validPrices = products.filter(p => typeof p.price === 'number' && p.price > 0);
console.log(validPrices);

///fonction getStringLists
function getStringLists(arr) {
  return arr.filter(item => typeof item === 'string');
}
console.log(getStringLists([1, 'hello', true, 'JS', 99]));

//Utilisation de reduce
// Somme des nombres
const sumNumbers = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sumNumbers);

// Concaténer les pays
const concatenated = countries.reduce((acc, curr, index) => {
  if (index === countries.length - 1) {
    return acc + ' et ' + curr;
  }
  return acc + ', ' + curr;
});
console.log(concatenated + ' sont des pays d\'Europe du Nord.');

//la différence entre certains et tous

//some : renvoie true si au moins un élément satisfait la condition.
//every : renvoie true si tous les éléments satisfont la condition

//utilisation de some et every
// Vérifier si certains noms ont + de 7 lettres
const someLongNames = names.some(name => name.length > 7);
console.log(someLongNames);

// Vérifier si tous les pays contiennent "land"
const allContainLand = countries.every(c => c.toLowerCase().includes('land'));
console.log(allContainLand);


///la différence entre find et findIndex et utilisation de find et findIndex

//find : retourne le premier élément qui satisfait la condition.
//findIndex : retourne l’index du premier élément qui satisfait la condition (ou -1 si rien trouvé)
//Trouver le premier pays avec 6 lettres
const firstSix = countries.find(c => c.length === 6);
console.log(firstSix);

// Position du premier pays avec 6 lettres
const indexSix = countries.findIndex(c => c.length === 6);
console.log(indexSix);

// Position de la Norvège
const norwayIndex = countries.findIndex(c => c === 'Norway');
console.log(norwayIndex);

// Position de la Russie
const russiaIndex = countries.findIndex(c => c === 'Russia');
console.log(russiaIndex);

