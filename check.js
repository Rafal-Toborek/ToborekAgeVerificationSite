const myText = document.getElementById("ageInput");
const mySubmit = document.getElementById("submitBtn");
const myResult = document.getElementById("resultText");


mySubmit.addEventListener("click", function () {
    let age = myText.value

    if (age <= 5){
        myResult.textContent= "You a little child"}
    
    else if (age > 5 && age <= 13){
        myResult.textContent= "You still a child"}

    else if (age > 13 && age < 18){
        myResult.textContent= "You a teen now"}
        
    else if (age >= 18 && age <= 65){
        myResult.textContent= "You old"}

    else if (age == 69) {
        myResult.textContent= "Funny Number"
    }


    else
        myResult.textContent= "You ancent"
});
