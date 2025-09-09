let wrapper = document.getElementById("container")
let darkmode = document.getElementById("theme-toggle")
let text = document.getElementById("input")
let button1 = document.getElementById("reset")
let button2 = document.getElementById("plusmin")
let button3 = document.getElementById("percentage")
let button4 = document.getElementById("plus")
let button5 = document.getElementById("minus")
let button6 = document.getElementById("times")
let button7 = document.getElementById("divide")
let button8= document.getElementById("equal")
let button9 = document.querySelectorAll(".number")

let previousValue = null
let currentValue = null
let operator = null

function reset(){
    previousValue = null;
    currentValue = null;
    operator = null;
    text.innerHTML ="0";
}
function togglesign(){
if (currentValue !== ""){
    currentValue = String(Number(currentValue)* -1);
    text.innerHTML =currentValue;
}
}
function percent(){
    if (currentValue !== null){
        currentValue = String(Number(currentValue)/ 100);
    text.innerHTML= currentValue;
}
}
function increaseValue(){
   let res = Number(currentValue) + Number(previousValue)
    text.innerHTML = res
}
function decreaseValue(){
   let res = Number(currentValue) - Number(previousValue)
    text.innerHTML = res
}
function multiply(){
   let res = Number(currentValue) * Number(previousValue)
    text.innerHTML = res
}
function divide() {
    if (currentValue === "0" || currentValue === 0) {
        text.innerHTML = "error";  // Prevent division by zero
    } else {
        let res = Number(previousValue) / Number(currentValue); // Correct variables
        text.innerHTML = res;
        previousValue = res;        // Optional: store result for further calculations
        currentValue = null;        // Reset currentValue for next input
    }
}

function equal(){
    if (operator && currentValue !== null){
        let result;
        let prev = Number(previousValue);
        let curr = Number(currentValue);
        if (operator === "+")result = prev + curr;
    else if(operator === "-")result = prev - curr;
    else if (operator === "*")result = prev * curr;
    else if (operator === "/"){
        if (curr === 0){
            text.innerHTML = "error";
            previousValue = null;
            currentValue = null;
            return;
        } else result = prev /curr;
    }
    text.innerHTML = result;
    previousValue = result;
    currentValue = nulll;
    operator = null;
}
}
       
function setOperator(op) {
    if (currentValue !== null) {
        previousValue = currentValue;  // Move currentValue to previousValue
        currentValue = null;           // Reset currentValue for next number
        operator = op;  
        text.innerHTML = previousValue + operator;               // Store the operator (+, -, *, /)
    }
}



button1.addEventListener("click", reset)
button2.addEventListener("click", togglesign)
button3.addEventListener("click", percent)
button4.addEventListener("click", () => setOperator("+"));
button5.addEventListener("click", () => setOperator("-"));
button6.addEventListener("click", () => setOperator("*"));
button7.addEventListener("click", () => setOperator("/"));
button8.addEventListener("click", equal)
button9.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (currentValue === null) {
            currentValue = btn.innerHTML;
        } else {
            currentValue += btn.innerHTML;
        }if(operator){
        text.innerHTML = previousValue + operator + currentValue;
    } else{
        text.innerHTML = currentValue;
    }
});
});
