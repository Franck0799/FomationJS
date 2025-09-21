// Exercice 1 : Déclaration de Variables avec Différents Types
let myname = "Kongo";
const nombre = 30;
let boolean = true;
let indefini;
const nuls = null;

console.log("Type de nombre :", typeof nombre);          
console.log("Type de chaine :", typeof myname);          
console.log("Type de boolean :", typeof boolean);        
console.log("Type de nul :", typeof nuls); 
console.log("Type de indefini :", typeof indefini);

// Exercice 2 : Conversion de types

let nombres = 456;
let chaine1 = (String(456));
let chaine2 = nombres.toString();

let chaine = "123";
let nombre1 = parseInt(chaine);

console.log("Type de nombre converti en chaine :", typeof chaine);
console.log("Type de nombre converti en chaine :", typeof chaine2);
console.log("Type de chaine converti en nombre :", typeof nombre);

//Exercice 3 : Vérification de Null et Undefined

let undef;         // undefined
let nul = null;    // null
console.log(undef == nul);   // true
console.log(undef === nul);  // false

//Exercice 4 : littéreaux de modèle
let nom = 'Franck';
let ages = 25;
console.log(`Je m'appelle ${nom} et j'ai ${ages} ans.`);

//Exercice 5 : expressions Boléennes
let a = 10;
let b = 5;

console.log(a > b);   
console.log(a < b);   
console.log(a >= b);  
console.log(a <= b);  

// Exercice 6 : Opérateurs Logiques
console.log(true && false);  // false (les deux doivent être vrais)
console.log(true || false);  // true  (au moins un vrai)
console.log(!true);          // false (inverse la valeur)

// //Exercice 7 : besoin d'explications
// if (0) console.log('Truthy'); else console.log('Falsy');        // Falsy
// if ("") console.log('Truthy'); else console.log('Falsy');       // Falsy
// if (null) console.log('Truthy'); else console.log('Falsy');     // Falsy
// if (undefined) console.log('Truthy'); else console.log('Falsy');// Falsy

// if ("text") console.log('Truthy'); else console.log('Falsy');   // Truthy
// if (1) console.log('Truthy'); else console.log('Falsy');        // Truthy

// Exercice 8 : If-Else pour Âge de Vote
let age = 17;

if (age >= 18) {
  console.log('Peut voter');
} else {
  console.log('Ne peut pas voter');
}


// Exercice 9 : Qwitch pour jours de la semaine

let jour = 1;

switch (jour) {
  case 1: console.log('Lundi'); break;
  case 2: console.log('Mardi'); break;
  case 3: console.log('Mercredi'); break;
  case 4: console.log('Jeudi'); break;
  case 5: console.log('Vendredi'); break;
  case 6: console.log('Samedi'); break;
  case 7: console.log('Dimanche'); break;
  default: console.log('Jour invalide');
}

// Exercice 10 : Operateur Terniaire

let num = 4;
console.log(num % 2 === 0 ? 'Pair' : 'Impair');

//Exercice 11 : If Imbriqué pour Notes

let note = 85;

if (note >= 90) {
  console.log('A');
} else if (note >= 80) {
  console.log('B');
} else if (note >= 70) {
  console.log('C');
} else {
  console.log('F');
}

let note1 = 65;
console.log(note1 >= 90 ? 'A' :note1 >= 80 ? 'B' : note1 >= 70 ? 'C' : 'F');

//Exercice 12 : Création et Accès à un Tableau
let fruits = ['pomme', 'banane', 'orange'];

console.log(fruits[0]);                 // premier élément → 'pomme'
console.log(fruits[fruits.length - 1]); // dernier élément → 'orange'
console.log(fruits.length);             // longueur → 3

//Exercice 13 : ajout et suppression d'éléments dans un tableau

let arr = [1, 2, 3];

arr.push(4);   // [1, 2, 3, 4]
arr.pop();     // [1, 2, 3]
arr.shift();   // [2, 3]
arr.unshift(0);// [0, 2, 3]

console.log(arr);

//Exercice 14 : Map, Filter, Reduce

let nums = [1, 2, 3];

let doubles = nums.map(n => n * 2);         // [2, 4, 6]
let pairs = nums.filter(n => n % 2 === 0);  // [2]
let somme = nums.reduce((acc, n) => acc + n, 0); // 6

console.log(doubles);
console.log(pairs);
console.log(somme);

//Exercice 15 : Tri d’un Tableau

let numbs = [3, 1, 2];
numbs.sort((a, b) => a - b);   // tri croissant

let strs = ['c', 'a', 'b'];
strs.sort();                  // tri alphabétique

console.log(numbs);
console.log(strs);

//Exercice 16 : Somme des nombres
let n = 10;
let add = 0;

for (let i = 1; i <= n; i++) {
  add += i;
}

console.log("Somme de 1 à", n, "=", add); 

//Exercice 17 : nombres pairs dans un tableau
let nombrs = [1, 2, 3, 4, 5, 6];
let index = 0;

while (index < nombrs.length) {
  if (nombrs[index] % 2 === 0) {
    console.log(nombrs[index]);
  }
  index++;
}

//Exercice 18 : triangle d'étoiles
let hauteur = 5;

for (let i = 1; i <= hauteur; i++) {
  let ligne = "";
  for (let j = 1; j <= i; j++) {
    ligne += "*";
  }
  console.log(ligne);
}

//Exercice 19 : Factoriel d'un nombre
function factoriel(n) {
  if (n <= 1) {
    return 1;
  }
  return n * factoriel(n - 1);
}

console.log(factoriel(5)); 

//Exercice 20 : Maximum de deux nombres
function max(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

console.log(max(3, 7)); // 7

//Exercice 21 : Fonction avec paramètres par défaut
function salutation(nom = "Invité") {
  console.log("Bonjour, " + nom + " !");
}

salutation();        // Bonjour, Invité !
salutation("Franck"); // Bonjour, Franck !

//Exercice 22 : Var vs Let
for (var i = 0; i < 3; i++) {
  console.log("var i =", i);
}
console.log("Après boucle avec var :", i); // i est encore accessible

for (let j = 0; j < 3; j++) {
  console.log("let j =", j);
}
console.log("Après boucle avec let :", j); // ❌ Erreur : j n’existe plus

//Exercice 23 : Closure simple
function createCompteur() {
  let compteur = 0;
  return function () {
    compteur++;
    return compteur;
  };
}

let incrementer = createCompteur();
console.log(incrementer()); // 1
console.log(incrementer()); // 2
console.log(incrementer()); // 3

//Exercice 24 : Variables gloales vs locales
var globale = 10;

function modifier() {
  globale += 5;
}

console.log("Avant :", globale); // 10
modifier();
console.log("Après :", globale); // 15

//Exercice 24 : Map pour doubler un tableau
let tableau = [1, 2, 3];
let nouveauTableau = tableau.map(x => x * 2);

console.log(nouveauTableau); // [2, 4, 6]

//Exercice 25 : Filtrer les nombres pairs
let nombresPairs = [1, 2, 3, 4, 5, 6];
let pairsOnly = nombresPairs.filter(x => x % 2 === 0);
console.log(pairsOnly); // [2, 4, 6]

//Exercice 26 : Réduire pour la somme
let valeurs = [1, 2, 3, 4];
let total = valeurs.reduce((acc, val) => acc + val, 0);
console.log(total); // 10

//Exercice 27 : Créer un Set et éliminer duplicates
let monSet = new Set([1, 2, 2, 3]);

console.log(monSet); // Set(3) {1, 2, 3}

//Exercice 28 : vérifier existence dans set
let monSet2 = new Set([1, 2, 3]);
monSet2.add(4);

console.log(monSet2.has(4)); // true
console.log(monSet2); // Set(4) {1, 2, 3, 4}

// Exercice 29 : Union de deux sets
let set1 = new Set([1, 2]);
let set2 = new Set([2, 3]);

let union = new Set([...set1, ...set2]);

console.log(union); // Set(3) {1, 2, 3}

//Exercice 30 : Destructuration d'un tableau
const [a, b, c] = [1, 2, 3];
console.log("a =", a, "b =", b, "c =", c); // a=1 b=2 c=3

//Exercice 31 : Destructuration d'un objet
const personne = { nom: "Franck", age: 30 };
const { nom, age } = personne;
console.log("Nom :", nom, "Âge :", age); 

//Exercice 32 : Opérateur de propagation(spread)
const tableau1 = [1, 2];
const tableau2 = [3, 4];
const fusion = [...tableau1, ...tableau2];

console.log(fusion); // [1, 2, 3, 4]

//Exercice 34 : correspondance basique avec regex
const regex1 = /monde/;
console.log(regex1.test("Bonjour monde")); // true

//Exercice 5 : Methode match
const regex2 = /\d+/g; // \d+ = suite de chiffres
const result = "abc123def456".match(regex2);

console.log(result); // ['123', '456']

//Exercice 36 : Remplacement avec regex
const regex3 = /\s/g; // \s = espace
const result2 = "Bonjour le monde".replace(regex3, "-");

console.log(result2); // 'Bonjour-le-monde'

//Exercice 37 : Console.table
const data = [
  { nom: "A", age: 20 },
  { nom: "B", age: 30 }
];

console.table(data);

//Exercice 38 : Console.time 
console.time("boucle");
for (let i = 1; i <= 1000; i++) {
  // rien, juste pour tester la vitesse
}
console.timeEnd("boucle"); // boucle: X ms

//Exercice 39 : Console.assert
console.assert(1 + 1 === 2, "Math est cassée!");
console.assert(2 + 2 === 5, "Erreur mathématique");

//Exercice 40: Bloc try-catch
try {
  let x = 1 / 0;
  if (!isFinite(x)) throw new Error("Division par zéro");
} catch (err) {
  console.log("Erreur :", err.message);
}

//Exercice 41 : Lancer une erreur
function verif(n) {
  if (n < 0) throw new Error("Négatif");
  return n;
}

try {
  console.log(verif(-1));
} catch (err) {
  console.log("Erreur :", err.message); // Erreur : Négatif
}


//Exercice 42 : Bloc finally
try {
  console.log("Opération en cours...");
  throw new Error("Erreur simulée");
} catch (err) {
  console.log("Erreur attrapée :", err.message);
} finally {
  console.log("Nettoyage"); // toujours exécuté
}


//Exercice 43 : Definition basique d'une classe
class Personne {
  constructor(nom) {
    this.nom = nom;
  }

  saluer() {
    return "Bonjour " + this.nom;
  }
}

const p = new Personne("Franck");
console.log(p.saluer()); // Bonjour Franck

//Exercice 44 : Héritage de classe
class Etudiant extends Personne {
  etudier() {
    return this.nom + " étudie";
  }
}

const e = new Etudiant("Franck");
console.log(e.saluer());  // Bonjour Franck
console.log(e.etudier()); // Franck étudie

//Exercice 45 : Méthodes statiques
class MathUtil {
  static somme(a, b) {
    return a + b;
  }
}

console.log(MathUtil.somme(5, 3)); // 8
