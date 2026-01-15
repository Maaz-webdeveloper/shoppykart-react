
// //  bmi = weight (in kg) / height^2 (in meters)
// function bmi(weight, height){
//     return weight / (height * height);
// }
// console.log(bmi(12, 12) .toFixed(2));
// // DISCOUNT CALCULATOR USING CLOSURES
// function discountCalculator(discount) {
//     return function (price){
//         return price - price * (discount / 100);
//     }
// }


// function discountCalculator(discount) {
//   return function (price) {
//     return price - price * (discount / 100);
//   };
// }
// let discounter = discountCalculator(10);
// console.log(discounter(1200));


// let ten = discountCalculator(10);
// let twenty = discountCalculator(20);

// console.log(ten(1200))
// console.log(twenty(1200));

// // BUILD A COUNTER USING CLOSURES
// function counter(){
//     let count = 0;
//     return function(){
//         count++;
//         return count;
//     }
// }
// let mycounter = counter();
// console.log(mycounter());    
// console.log(mycounter());
// console.log(mycounter());

// // CREATE A  PURE FUNCTION TO TRANSFORM A VALUE
// function double (val){
// return val * 2;
// } 
// console.log(double(5));

// // uSE IFFE TO ISOLATE VARIABLE
// (function () {
//     let password = "secret password";
//     console.log(password)
// })(); 


// // ARRAYS 
  

// let arr = [1, 2, 3, 4, 5];
// arr [2] = 12    // modify
// arr.push(12); // Add to end
// arr.pop(); // Remove last
// arr.shift(); // Remove first
// arr.unshift(0); // Add to start
// arr.splice(1, 2); // Remove 1 item starting at index 2
// arr.reverse(); // Reverse order

// let newArr = arr.slice(0, 3); // Extract from index 0 to 3 (not including 3)
 

// //  sort hamsha function leta ha jo do value leta ha 
// let arr = [11, 82, 23, 34, 15];
// let srr = arr.sort(function(a, b){ 
//     return b-a;  // descending order 
// }); 
 

// (sort, map, filter, reduce, forEach) ya sb function accept krta ha

                // FOR EACH
// let arr = [1, 2, 3, 4, 5];
// arr.forEach(function(val){
// console.log(val + 10);
// });


// MAP
// map sirf tab use krna ha jab apko ek naya array banana hai pichle array ka data ka basis per
// map dikhta hi sath dimag ma aak blank array bana lia karo 
// jb bhi ap ko aisa kais dikh jai jhan ak aray sa naya array bna ga and wo naya array kxh value ko rkha ga tab map chalah ga
// let arr = [9, 62,25, 12,4,5] 
// let newarr = arr.map(function(val){
//     if (val > 10) return val;
//     return 12;
// });



//                       FILTER
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let newarr = arr.filter(function(val){
//     if (val > 4) return true;
// });



            //    REduce
// let arr = [1,2,3,3,4,5];
// let ans = arr.reduce(function(accumulator, val){
//     return accumulator + val;
// }, 0); /* 0 initial value ha accumulator ki agar hum 0 na dein tu by default wo arr ka pehla value le ga accumulator ki value k liye*/



//            FIND
// let arr =[1,2,3,4,1,2,3,5];
// let findarr = arr.find(function(val){
//     return val === 1;
// });



//          SOME
// some kam sa kam aik condition true honi chahiye
// let arr = [10,20,30,40,50,60,100];
// let someResult = arr.some(function(val){
//     return val > 60;
// });


//        EVERY
// sari condition true honi chahiye
// let arr = [10,20,30,40,50];
// let everyResult = arr.every(function(val){
//     return val > 5;
// });


// ARRAY DESTRUCTURING
// let arr = [1, 2, 3, 4, 5];
// let [a,b, , c] = arr;


    //   SPREAD OPERATOR
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let arr2 = [...arr];





// QUESTION AND ANSWER
  
// Q1= Create an Arrray with 3 fruits and print the second fruit.
// let fruits =["apple", "banana", "orange"];
// console.log(fruits[1]);

// Q2= Add "Mango" at the end and "Pineaple" at the begining of this array.
//   let fruits =["apple","banana"];
//   fruits.push("manago");
//     fruits.unshift("pineaple");


// Q3= Replace "Banana" with "kiwi" in the array above.
// let fruits =["Apple", "Banana"];
// fruits.pop();
// fruits.push("kiwi"); /* OR fruits[1] = "kiwi"  */
// console.log(fruits);

// Q4= Whats the difference between .push() and .unshift() ?
// .push() adds an element to the end of the array, while .unshift() adds an element to the beginning of the array.
 

// Q5= Remove the last item from this array using a method:
// let numbers = [1, 2, 3, 4, 5];
// numbers.pop();
// console.log(numbers);


// Q6= Insert "Red" and "Blue" at index 1 in this array:
// let colors = ["Green", "Yellow", "Orange"];
// colors.splice(1,0, "red", "blue");
// console.log(colors);



// Q7= Extract only the middle 3 elements from this array
// let nums = [1,2,3,4,5,6];
// let middleitems = nums.slice(2, 5);




// Q8= Sort this array alphabetically and then reverse it:
// let names = ["John", "Alice", "Bob", "Charlie"];
// names.sort() .reverse();

  


// Q9= Use .map() to square each number:
// let arr = [1, 2, 3, 4, 5];
// let newarr = arr.map(function(val){
//     return val * val;
// });




// Q10= Use .filter() to keep numbers greater then 10:
// let arr = [5, 12, 8, 20, 3, 15];
// let newarr = arr.filter(function(val){
//     return val > 10;
// });




// Q11= USe .reduce() to find the sum of this array:
// let arr = [10, 20, 30, 40, 50];
// let sum = arr.reduce(function(acc, val){
//     return acc + val;
// },0);




// Q12= Use .find() to get the first number less then 10:
// let arr = [12, 5, 8, 20, 3, 15];
// let ans = arr.find(function(val){
//     return val < 10;
// });
// find pehla jo value milti ha wo return kr deta ha or baqi ko ignore kr deta ha



// Q13= Use .some() to check if any student has scored below 35:
// let arr = [45, 60, 28, 90];
// let someResult = arr.some(function(val){
//     return val < 35;
// });



// Q14= Use .every() to check if all numbers  are even:
// let arr = [2, 4, 6, 8, 10];
// let ans = arr.every(function(val){
//     return val % 2 === 0
// });


// Q15= DEstructure this array to get firstName and lastName:
// let fullName = ["John", "Doe"];
// let [firstName, lastName] = fullName;



// Q16= Merge two arrays using spread operator:
// let a = [1,2,3];
// let b = [4,5,6];

// let c = [...a, ...b];


// Q17= Add "Pakistan" to the start of this array using spread operator:
// let countries = ["USA", "UK", "CAnada"];
// countries = ["PAkistan", ...countries];



// Q18= Clone this array properly (not by reference):
// let arr = [1, 2, 3, 4, 5];
// let clonedArr = [...arr]; 



                        //  difference between OBJECT AND ARRAY
// Example shahr ka  bht sa tree shahr ka bht sara dogs hun tuu array bnai ga 
// ab shar ka sara sheriyan coding school ka founder harsh ak hi hi ha object bnai ga 
// object hum tb bnai ga jb ak entity ka bara ma sab kch chahiya
// jab hum ak banda ki baat krain ga jasa harsh ka bara ma sari detail chahiya  ak banda ki baat krain ga tu object bnai ga 
// zayada logo ki baat krain ga tuu array bnai ga




//                   OBJECTS IN JAVASCRIPT
        //  NESTING AND DEEP ACCESS
// const user = {
//     name: "harsh",
//     age: 24,
//     isAdmin: true,
//     address: {
//         street: "123 main st",
//         city: "New York",
//         country: "USA" ,
//         locations: {
//             lat: 40.7128,   
//             lng: -74.0060
//         },
//     },
// };
//     //  OBJECT DESTRUCTURING
    // let {lat,lng} =  user.address.locations;  /*lat or lng ko access krna ha tu hum is tarha krain ga*/



// LOOPING for-in, OBJECT.KEYS(), OBJECT.ENTRIES()
 
// let obj = {
//     name: "harsh",
//     age: 24,
//     email: "test@gmail.com"
// };
// for(let key in obj){
//     console.log(key, obj[key])
// };


// OBJECT.KEYS()
// Object ki sari keys ko array ma daal data ha
// let obj = {
//     name: "harsh",
//     age: 24,
//     email: "test@gmail.com" 
// }
// // console.log(Object.keys(obj));
// // // // OBJECT.ENTRIES()
// console.log(Object.entries(obj));




//  COPYING  OBJECTS: SPREAD, OBJECT.ASSIGN ,DEEP CLONE
// let obj = {
//     name: "harsh",
//     age: 24,
//     email: "test@gmail.com"
// }
// let obj2 = {...obj};


// OBJECT.ASSIGN 
// let obj = {
//     name: "harsh",
//     age: 24,
//     email: "test@gmail.com"
// }
// let obj2 = Object.assign({price: 100}, obj);




//           DEEP CLONING
// deep cloning ka matlab ha k agr object k ander ak or object ha tu wo bhi copy ho jaye na k sirf reference copy ho
//  let obj = {
//     name: "harsh",
//     age: 24,
//     email: "test@gmail.com",
//     address: {
//         city: "New York",
//         country: "USA"
//     },
// };
 
// let obj2 = JSON.parse(JSON.stringify(obj)); 
//  /*jo JSON.parse hota ha wo JSON.stringify ko asal form ma la ata ha         */
// stringify jo hota ha wo object ko string ma convert kr deta ha
// phir jb hum JSON.parse krain ga tu wo string ko wapis asal object ma convert kr de ga
// is tarha hum deep cloning kr sakta ha


 

// OPTIONAL CHAINING , COMPUTED PROPERTIES
//   let obj = {
//     name: "harsh",
//     age: 24,
//     email: "test@gmail.com",
//     addresses: {
//         city: "New York",
//         country: "USA"
//     },
// };


// obj?.address?.city;      /*agar address ha to city ko access krna ha agr address na ho tu undefined return krna ha error na dy*/




//   COMPUTED PROPERTIES
// let role = "admin";

//    let obj = {
//     name: "harsh",
//     age: 24,
//     email: "test@gmail.com",
//     address: {
//         city: "New York",
//         country: "USA"
//     },
//     [role] : "maaz",
// };
    /*jo variable ha uska value ko as a key use krna ha tu hum is tarha krain ga*/




                                        // QUESTION AND ANSWER
// Q1= Create an object for a student with name, age, and isEnrolled.

// let obj = {
//     name: "john",
//     age: 20,
//     isEnrolled: true,
// };


// Q2= Can an object key be a number or boolean? Try this:

// let obj = {
//     true: "yes",
//     42: "answer",
// };
// console.log(obj[true]);


// Q3= Access the value of "first-name" from this object:
// const user = {
//     "first-name": "john",
// };
// console.log(user["first-name"]);


// Q4= Given a dynamic key let key = "age", how will you access user[key]?

// let key = "age";
// const user = {
//     age: 30,
// };
// console.log(user[key]);


// Q5= From the object below, print the latitude:
// const locations = {
//     city : "New York",
//     cordinates: {
//         lat: 40.7128,
//         lng: -74.0060,
//     },
// };
// console.log(locations.cordinates.lng);




// Q6= What will happen if coordinates is missing? How can you prevent errors?
// const locations = {
//     city : "New York",
//     coordinate: {
//         lat: 40.7128,
//         lng: -74.0060,
//     },
// };
// console.log(locations?.coordinate?.lat);



// Q7= Destructure the city and lat from the location object above.
// const locations = {
//     city : "New York",
//     coordinate: {
//         lat: 40.7128,
//         lng: -74.0060,
//     },
// };
// let {city}  = locations;
// let {lat} = locations.coordinate;




//Q8= Destructure the key "first-name" as a variable called firstName.
// const user = {
//     "first-name" : "John",
// };
// let {"first-name": firstName} = user;
// console.log(firstName);

// "first-name" key me dash hai is liye dot se access nahi hota
// destructuring me key ko quotes me likh kar naya variable banaya
// firstName me "John" aa jata hai




// Q9= Use for-in to log all keys in this object:
// const course = {
//     title: " JavaScript Developer",
//     duration: "6 months",
// };
// for(let key in course){
//     console.log(key);
// };



// Q10= Use Object.entries() to print all key-value pairs as:
// const course = {
//     title: " JavaScript Developer",
//     duration: "6 months",
// };
// Object.entries(course).forEach(function(val){
//     console.log(val[0] + ":" + val[1]);
// });
// object.entries jo hota ha wo array return krta ha jhan key or value dono hoti ha
// is liye hum for each chala kr key or value ko access kr sakta ha


// Q11= Clone this object using spread operator:
// const original = {a: 1, b: 2};
// const copy = {...original};


//Q12= what is problem with this:
// const obj1 = {info: {score:80}};
// const clone = {...obj1};
// clone.info.score = 100;
// console.log(obj1.info.score); 
// problem ye ha k yhan deep clone nahi hua sirf reference copy hua ha is liye original object ma bhi change ho ga

// Q13= Deep clone the obj1 safely:
// const obj1 = {info: {score:80}};
// let newobj = JSON.parse(JSON.stringify(obj1));
// newobj.info.score = 100;


// Rewrite this safely using optional chaining:
// const person = {};
// console.log(person?.profile?.name);
 
// Use a variable to dynamically assign a property.
// const key = "role";
// let obj = {
//     name: "maaz",
//     [key]: "admin",
// };






























































































                            






























































































































































