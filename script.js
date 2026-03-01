let currentValue='';
document.querySelector("#display").value= currentValue;

function getoperand(value){
    currentValue=currentValue+ value;
    document.querySelector("#display").value= currentValue;
}

function delelement(){
    currentValue=currentValue.slice(0,-1);
    document.querySelector('#display').value=currentValue;
}

function clearScreen(clear){

    currentValue='';
    document.querySelector("#display").value=currentValue;
}

function equal(){
    document.querySelector("#display").value=eval(currentValue);
}