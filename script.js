// CALCULATOR

const display = document.getElementById('display');

function appendToDisplay(input){
   display.value += input;
}

function deleteLastFigure(){
   display.value = display.value.slice(0,-1)
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
   try{
    display.value = eval(display.value);
}catch{
    display.value = 'Error'
}
}

function appendValue(value){
    // Replace 'x' with '*' for Javascript multiplication
    if(value === 'x') value ='*';
    if (value === '/') value = '/';
    display.value += value;
}

function percentage() {
  display.value = parseFloat(display.value) / 100;
}

function square() {
  if (display.value) {
    display.value = Math.pow(parseFloat(display.value), 2);
  }
}

function squareRoot() {
  if (display.value) {
    display.value = Math.sqrt(parseFloat(display.value));
  }
}


