// let abcd = document.querySelector("#abcd");
// window.addEventListener("mousemove", function (e) {
//   abcd.style.top = e.clientY + "px";
//   abcd.style.left = e.clientX + "px";
// });


    // new topic
// let form = document.querySelector("form")

// form.addEventListener("submit", function(e){
// e.preventDefault();
// })






    // new topic
// main div
//  nav div
//   links
//   button
// document.querySelector("#nav")
// .addEventListener("click", function(){
//     alert("clicked")
// });










        // new topic
// document.querySelector("ul")
// .addEventListener("click", function(e){
//  e.target.classList.toggle("lt")
// })









    // Event Capturing
    // jab bhi app click krta ho ya koi bhi event raise krta hoo 
    // to apka jo event flow 2 phase ma chalta ha:
    
    // Phase 1: event top level element sa neecha ki taraf aayga
    // Phase 2: event raised element se parent ki taraf jaayge

    // Aur pahla phase 1 hoti ha
//   let a = document.querySelector(".a")
//   let b = document.querySelector(".b")
//   let c = document.querySelector(".c")
//   let btn = document.querySelector("button")

//   btn.addEventListener("click", function(){
//     console.log("button clicked")
//   });
//   c.addEventListener("click", function(){
//     console.log("c clicked")
//   });
//   b.addEventListener("click", function(){
//     console.log("b clicked")
//   }, true);
//   a.addEventListener("click", function(){
//     console.log("a clicked")
//   });









// let inp = document.querySelector("input");
// let span = document.querySelector("span");

// inp.addEventListener("input", function(){
// let left = 20 - inp.value.length;
// span.textContent = left;
// if(left < 0){
//     span.style.color = "red"
// } else {
//     span.style.color = "white"
// }
// })


// let nm = document.querySelector("#name")
// let form = document.querySelector("form")

// form.addEventListener("submit", function(e){
//     e.preventDefault();
//     //     if(nm.value.length <= 2){
//     //         document.querySelector("#hide").style.display = "initial"
//     // }else{
//     //     document.querySelector("#hide").style.display = "none"
//     // }
// const usernameRegex = /^[a-zA-Z0-9_]{3,5}$/;
//     let ans =  usernameRegex.test("a_a")
//     console.log(ans);
// })

let email = document.querySelector("#email")
let password = document.querySelector("#password")
let form = document.querySelector("form")

form.addEventListener("submit", function(e){
e.preventDefault();
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
let email = emailRegex.test(email.value)
let password = passwordRegex.test(password.value)

if(!emailans){
    document.querySelector("#emailError").textContent = "Email is incorrect";
    document.querySelector("#emailError").style.display = "initial";
}
if(!passwordans){
document.querySelector("#passwordError").textContent = "Password is incorrect";
document.querySelector("#passwordError").style.display = "initial";
}
})














