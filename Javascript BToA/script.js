// let num1 = parseFloat(prompt("Enter Number 1"));
// let num2 = parseFloat(prompt("Enter Number 2"));

let operator = prompt("Choose Operator +, - , *, /");
function check(){
    let num1 =parseInt (document.getElementById("num1").value);
    
    let num2 = parseInt(document.getElementById("num2").value);
  
let result ;
if(operator === "+"){
     result =  num1 + num2;
    document.getElementById("value").innerText = "Addition" + result;
   
}else if(operator === "-"){
      result =  num1 - num2;
    document.getElementById("value").innerText = "Minus" + result;
    
}else if(operator === "*"){
      result =  num1 * num2;
    document.getElementById("value").innerText = "Addition" + result;
   
}else if(operator === "/"){
    result =  num1 / num2;

    document.getElementById("value").innerText = "Addition" + result;
}
else{
    // result = "Invalid Result";
    document.getElementById("value").innerText = "Invalid Number ";

}
}


// -----even or odd

function checkNumber() {
    let num = document.getElementById("userName").value
    num = parseFloat(num);

    if(isNaN(num)){
        document.getElementById("result").innerText = "Please enter proper number";
    }else if( num % 2 ===  0 ){
      document.getElementById("result").innerText = "Even nUmber" + num;
    }
    else{
      document.getElementById("result").innerText = "Odd Number" + num;
    }
}


// ----- Choose Operator -----

function check(operator){



let addNum1 = Number(document.getElementById("addNum1").value);
let addNum2 = Number(document.getElementById("addNum2").value);

let answer;

if(operator === '+'){
    answer = addNum1 + addNum2;
    document.getElementById('res').innerText = "Addition =" + answer;
}else if (operator === '-'){
    answer = addNum1 - addNum2;
    document.getElementById('res').innerText = "Minus =" + answer;
} else if (operator === '*'){
    answer = addNum1 * addNum2;
    document.getElementById('res').innerText = "Multi =" + answer;
} else if (operator === '/'){
    answer = addNum1 / addNum2;
    document.getElementById('res').innerText = "Div =" + answer;
}else {
    document.getElementById('res').innerText = "Invalid Number" + answer;
}
}

//To do list

function addWork(){
    let input = document.getElementById("toDo");
    let list = input.value.trim();  

    if(list === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
    <span onClick = "toggleTask(this)">${list}</span>
    <button onClick = "deleteTask(this)">Delete</button>
    <button onClick = "updateTask(this)">Update</button>
    `;

    document.getElementById("workList").appendChild(li);
    input.value = "";

}

function toggleTask(element){
    element.parentElement.classList.toggle("Completed");
}

function deleteTask(button){
    button.parentElement.remove();
}

function updateTask(button){
    button.parentElement.update();
}

// Clock 

function updateClock(){
    let now = new Date();

    let hours = now.getHours();
    let minutes =now.getMinutes();
    let seconds = now.getSeconds();


    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    let timeString =hours + ":" + minutes + ":" + seconds;
    document.getElementById("clock").innerText = timeString;
}

setInterval(updateClock, 1000);
updateClock();


// Calculator code

let display = document.getElementById("display");


function appendValue(value){
    display.value += value;


}

function calculate(){
    try{
        display.value = eval(display.value);
    }catch{
        display.value = "Error";
    }
}

function  clearDisplay(){
    display.value = "";
}

// Quote Code

let quotes = [
    "This is best quote!",
    "Trading Is not prediction it is a sychology game",
    "You have a patience than only start to trading otherwise it will be colopse your life",
    "Dont regret small amount of stoploss. It is a fees of market think like that in every trade",
    "Always add a stoploss in every trade and maintain risk reward ration trade"
];

function press(){
    let randomQuote = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomQuote]; 
}


// even or odd

function checkOdd(){
    let num = document.getElementById("even").value;

    num= Number(num);

    let result;
    if(num % 2 === 0){
        result = "Even";
    }else{
        result = "Odd";
    }
    document.getElementById("display").innerText = result;
}

// let even = document.getElementById("even").value;

// if (even % 2 === 0){
//     console.log("Even");
// }else{
//     console.log("Odd");
// }

// let output = document.getElementById("display").innerText = even;

let checking = prompt("Enter the number");
const n = Number(process.argv[2]);
if (!Number.isInteger(n)) {
  console.log('Usage: node evenOdd.js <integer>');
  process.exit(1);
}
console.log(n + ' is ' + (n % 2 === 0 ? 'even' : 'odd'));