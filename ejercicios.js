/* Crea dos variables: una con tu nombre y otra con tu apellido. 
Imprime ambos juntos en un solo console.log() */

let nombre = "Nicolas";
let apellido = "Luna";

console.log(nombre, apellido); 

/*2. Crea una variable con un número. Súmale 5, luego multiplícalo por 3 e imprime el resultado.*/

let x = 5;
x = x + 5;
x = x * 3;
console.log("x es", x);

/*3. Crea una variable con tu comida favorita e imprímela en consola.*/

let ComidaFavorita= "bistec a lo pobre";
console.log("Mi comida favorita es", ComidaFavorita);

/*4. Crea dos variables `a = 10` y `b = 3`*/

let a = 10;
let b = 3;


/*Imprime: La suma, La resta, La multiplicación, El resultado del módulo (`%`)*/

console.log("suma =", a+b ,"resta =", a-b, "muliplicación =", a*b, "resto de la oprasion =", a%b);

/*Ahora cambia los valores por tipo de datos strings y luego string y number 
¿Qué sucede en cada uno?*/


a = "10";
b = "3";

console.log("2 string");
console.log("suma =", a+b ,"resta =", a-b, "muliplicación =", a*b, "resto de la oprasion =", a%b);

a = "10";
b = 3;

console.log("1 atring y 1 number");
console.log("suma =", a+b ,"resta =", a-b, "muliplicación =", a*b, "resto de la oprasion =", a%b);


//5. Crea una variable `edad = 15` Imprime si: es mayor a 10 - es menor a 18

let edad = 15;

console.log(edad > 10);
console.log(edad < 18);

//6. Crea una variable `numero = 8` Imprime si: es mayor que 5 Y menor que 10

let numero = 8; 
console.log(numero > 5 && numero < 10);


//7. Crea una variable `nota = 6` Imprime si: es igual a 7

let nota = 6;
console.log(nota == 7);

//8. Crea una variable `temperatura = 25` Imprime si: - es mayor o igual a 30

let temperatura = 25;
console.log(temperatura >= 7);


//9. Crea dos números Imprime: si son iguales, si uno es mayor que el otro

let n1 = 12; 
let n2 = 10;

console.log(n1 == n2);

console.log(n1 > n2 || n1 < n2);


//10

let Edad=17;
let tienePermiso=true;

if (Edad >= 18 && tienePermiso) {
    console.log("puede conducir");
} else {
    console.log("no puede conducir");
};

//11
let usuario="admin";
let password="1234";

console.log(usuario,  password)