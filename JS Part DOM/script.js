// // DOM Manipulation
// // html se element select karna
// // text badalna
// // html badalna
// // css badalna
// // attribute badalna
// // event listener lagana

// // Selecting elements: getElementById, getElementsByClassName, querySelector, querySelectorAll

// // Innertext, textContent, innerHTML.

// //Attribute manipulation: setAttribute, getAttribute, removeAttribute

//                                            // Setattribute
// // let a = document.querySelector("a")
// // a.setAttribute("href", "https://www.youtube.com/")
// // let img = document.querySelector("img");
// // img.setAttribute(
// //   "src",
// //   "https://images.unsplash.com/photo-1761839258239-2be2146f1605?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8"
// // );


//                               //getAttribute  
// // let a = document.querySelector("a");
// // console.log(a.getAttribute("href"));

//                                 //removeAttribute
// // let a = document.querySelector("a");
// // a.removeAttribute("href");


// {
//   /* <input id="inp" type="text"></input> */
// }
// // document.getElementById("inp").setAttribute("type", "password")
// // document.getElementById("inp").getAttribute("type")
// // document.getElementById("inp").removeAttribute("type");
// // setAttribute value set ya change karta hai
// // getAttribute value read karta hai
// // removeAttribute attribute delete karta hai



//                   //Dynamic DOM Manipulation: createElement, appendChild, removeChild, prepend 
// // Create element
// // append/prepend karo jaha bhi element chahiya waha

// let a = document.createElement("h1");
// a.textContent = "This is created JS with maaz";
// // document.body.prepend(a);

// document.querySelector("body").prepend(a);

// // removeChild
// // let h1 = document.querySelector("h1");
// // h1.remove();



// let h1 = document.createElement("h1");
// h1.textContent = "hey ma bahr sa aya hun";
// document.querySelector("div").append(h1);

// let h2 = document.querySelector("h2")
// h2.style.color = "red"
// h2.style.backgroundColor = "yellow"
// h2.style.border = "2px solid black"
// h2.style.padding = "10px"
// h2.style.textAlign = "center"
// h2.style.fontFamily = "Arial, sans-serif"
// h2.style.fontSize = "24px"  
// h2.style.borderRadius = "8px" 
//                                    // Event handling 

// let div = document.querySelector("div")
// div.addEventListener("click", function(){
//   div.style.color = "green"
// });
// let inp = document.querySelector("input" (j){
//   if (j.data !== null){
//     console.log(j.data)
//   }
//   })

// let sel = document.querySelector("select")
// let device = document.querySelector("#device")
// sel.addEventListener("change", function(e){
//   device.textContent = `${e.target.value} selected`
// });




// let h1 = document.querySelector("h1")

// window.addEventListener("keydown", function(e){
//   if(e.key === " "){
//     h1.textContent = "SPC"
//   }
//   else{
//     h1.textContent = e.key
//   }
// })











// let btn = document.querySelector("#btn")

//  let file = document.querySelector("#fileinp")

// btn.addEventListener("click", function(){
//   file.click();
// })


// file.addEventListener("change", function(e){
//   btn.textContent = e.target.files[0].name
// })






let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");

form.addEventListener("submit", function(e){
    e.preventDefault();

    console.log(inputs[0].value, inputs[1].value, inputs[2].value);
});



              


 










