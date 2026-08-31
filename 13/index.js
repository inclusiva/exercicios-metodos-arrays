const numerosA = [10, 1, 5, 50, 20, 30, 3, 4, 8, 2];
numerosA.sort((a, b) => a - b);
console.log("a)", numerosA.join(', '));

const numerosB = [10, 1, 5, 50, 20, 30, 3, 4, 8, 2];
numerosB.sort((a, b) => b - a);
console.log("b)", numerosB.join(', '));

const numerosC = [10, 1, 5, 50, 20, 30, 3, 4, 8, 2];
numerosC.sort();
console.log("c)", numerosC.join(', '));

const frutasD = ["Banana", "Amora", "abacaxi", "uva", "Pera"];
frutasD.sort((a, b) => a.localeCompare(b));
console.log("d)", frutasD.join(', '));

const frutasE = ["Banana", "Amora", "abacaxi", "uva", "Pera"];
frutasE.sort((a, b) => b.localeCompare(a));
console.log("e)", frutasE.join(', '));

const frutasF = ["Banana", "Amora", "abacaxi", "uva", "Pera"];
frutasF.sort((a, b) => a.length - b.length);
console.log("f)", frutasF.join(', '));

/* Imprime:
a) 1, 2, 3, 4, 5, 8, 10, 20, 30, 50
b) 50, 30, 20, 10, 8, 5, 4, 3, 2, 1
c) 1, 10, 2, 20, 3, 30, 4, 5, 50, 8
d) abacaxi, Amora, Banana, Pera, uva
e) uva, Pera, Banana, Amora, abacaxi
f) uva, Pera, Amora, Banana, abacaxi */. 