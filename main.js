let visor = document.getElementById("resultados");
let valor1 = null;
let valor2 = null;
let op = null;
function numeros(btn) {
    let num = btn.value;
    if (visor.value == "0"){
        visor.value = num;
    }
    else {
        visor.value += num;
    }
    console.log(visor.value);
}
function operacao(btn) {
    valor1 = parseFloat(visor.value);
    op = btn.value;
    visor.value += " " + op + " ";
    console.log(visor.value);
}
function resultado(){
    let partes = visor.value.split(" ");
    valor2 = parseFloat(partes[2]);
   
        switch(op){
            case "+":
                visor.value = (valor1 + valor2);
                break;
            case "-":
                visor.value = (valor1 - valor2);
                break;
            case "x":
                visor.value = (valor1 * valor2);
                break;
            case "/":
                visor.value = (valor1 / valor2);
                break;
            
        }
    
    valor1 = parseFloat(visor.value);
    console.log(visor.value);
}
function limpar(){
    visor.value = "0";
    valor1 = null;
    valor2 = null;
    op = null;
    console.log(visor.value);   
}