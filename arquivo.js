
let display = document.querySelector("#painel");
let currentInput = ""
let currentOperador = ""

function selectNumber(value){ 
    currentInput += value
    display.innerHTML = currentInput
}

function selectOperator(operator){ 
    if(currentInput === "" && operator !== "") return
    currentInput += operator
    display.innerHTML = currentInput;
}

function clearDisplay(){
    currentInput = ""
    display.innerHTML = ""
}

function calculate(){ 
    try { 
        let result = eval(currentInput)
        if(!Number.isInteger(result)){ 
            result = result.toFixed(2)
        }
        currentInput = result;
        display.innerHTML = currentInput;
    } catch(error){ 
        display.innerHTML = "Error"
        currentInput = "";
    }

}