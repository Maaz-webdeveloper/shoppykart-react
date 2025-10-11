// ✅ LOGICAL AND (&&) OPERATOR
// Dono condition true honi chahiye
let x = 10;
let y = 20;

if (x > 5 && y < 25) {
  console.log("A"); // Dono conditions true hain, output: A
} else {
  console.log("B");
}

// ✅ LOGICAL OR (||) OPERATOR
// Agar koi ek condition bhi true ho, to block chalega
let isadmin = true;
let isloggedin = false;

if (isadmin || isloggedin) {
  console.log("access granted"); // isadmin true hai, output: access granted
} else {
  console.log("access denied");
}

// ✅ LOGICAL NOT (!) OPERATOR
// Condition ko ulta (negate) karta hai
let temp = 35;

if (!(temp < 30)) {
  console.log("hot"); // temp < 30 is false → !false is true → output: hot
} else {
  console.log("Pleasent");
}

// ✅ TRUTHY / FALSY VALUE CHECK
// JavaScript mein kuch values ko falsy mana jata hai: false, 0, "", null, undefined, NaN
let p = 0;

if (p) {
  console.log("Truthy");
} else {
  console.log("Falsy"); // 0 is falsy, so output: Falsy
}

// ✅ TERNARY (CONDITIONAL) OPERATOR
// Compact if-else ka short form
let score = 78;

let grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "Fail";

console.log(grade); // score = 78 → grade is B

//   TERNARY OPERATOR
let points = 20;

let status = points > 100 ? "Gold" : points > 50 ? "Silver" : "Bronze";

console.log(status);

//   TERNARY OPERATOR
let loggedin = true;
let hastoken = false;

let access = loggedin && hastoken ? "Allow" : "Deny";

console.log(access);

// INCREAMENT AND DECREAMENT

let a = 5;
a++;
console.log(a);

let b = 7;
++b;
console.log(b);

// let x = 3;
// let y = x++;
// console.log(x, y);

// let p = 4
// let q = ++p;
// console.log(p, q);

let m = 10;
console.log(m--); //LINE 1
console.log(m); //LINE 2

let n = 5;
let result = n++ + ++n;
console.log(result);

let likes = 100;
function likepost() {
  return ++likes;
}
console.log(likepost());
console.log(likes);

let count = 5;
if (count-- === 5) {
  console.log("matched");
} else {
  console.log("Not matched");
}



let fruit = "apple";
switch (fruit) {
case "banana":
console.log("Yellow");
break;
case "apple":
console.log("Red");
break;
default:
console.log("Unknown");
}

