let form = document.querySelector("form"); //sab sa phla form ko select kia
let inputs = document.querySelectorAll("input");
let main = document.querySelector("#main");

// form submit ho ga jb tu function chale gi form ko prevent kr dia
// tuu reload na ho ga agr reload naa ho tuu input ma likha data hama mil jai ga
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // fir card nam ka div bnaya islia bnaya ta k hum us ma profile ka data daal saken uski class card rakh di
  let card = document.createElement("div");
  card.classList.add("card");

  //fir hum na div bnaya jis ka naam profile rakh dia uski class profile rakh di
  let profile = document.createElement("div");
  profile.classList.add("profile");

  //fir hum na ak img tag banaya jiska naam img rakh dia img tag ka src attribute input ki value sa lia
  let img = document.createElement("img");
  img.setAttribute("src", inputs[0].value);

  // fir hum na h3,h5 or p tag banaya or unka text content input ki value sa lia
  let h3 = document.createElement("h3");
  h3.textContent = inputs[1].value;
  let h5 = document.createElement("h5");
  h5.textContent = inputs[2].value;
  let p = document.createElement("p");
  p.textContent = inputs[3].value;

  //fir hum na profile ma img daal di or card ma profile daal di or card ma h3,h5 or p daal dia
  profile.appendChild(img);
  card.appendChild(profile);
  card.appendChild(h3);
  card.appendChild(h5);
  card.appendChild(p);

  // fir hum na main ma card daal dia
  main.appendChild(card);

  // last ma hum na input ki value khali kr di ta k agla data daal saken
  inputs.forEach(function (inp) {
    if (inp.type !== "submit") inp.value = "";
  });
});
