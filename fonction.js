//  Inverser une chaîne
function inverserChaine(str) {
 return str.split("").reverse().join("");
}

// Compter le nombre de caractères
function compterCaracteres(str) {
 return str.length;
}

//  Capitaliser la première lettre de chaque mot
function capitaliserMots(phrase) {
 return phrase
 .split(" ")
 .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase())
 .join(" ");
}


// Trouver le maximum du tableau
function maxTableau(tab) {
 return Math.max(...tab);
}

//  Trouver le minimum du tableau
function minTableau(tab) {
 return Math.min(...tab);
}

// Calculer la somme des éléments du tableau
function sommeTableau(tab) {
 return tab.reduce((acc, val) => acc + val, 0);
}

// Filtrer un tableau selon une condition
function filtrerTableau(tab, condition) {
 return tab.filter(condition);
}


// Factorielle d'un nombre
function factorielle(n) {
 if (n < 0) return null;
 if (n === 0) return 1;

 let result = 1;
 for (let i = 1; i <= n; i++) {
 result *= i;
 }
 return result;
}

// Vérifier si un nombre est premier
function estPremier(n) {
 if (n <= 1) return false;

 for (let i = 2; i <= Math.sqrt(n); i++) {
 if (n % i === 0) return false;
 }
 return true;
}

// Générer la suite de Fibonacci
function fibonacci(n) {
 if (n <= 0) return [];

 let suite = [0];
 if (n === 1) return suite;

 suite.push(1);

 for (let i = 2; i < n; i++) {
 suite.push(suite[i - 1] + suite[i - 2]);
 }

 return suite;
}
