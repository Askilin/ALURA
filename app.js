let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10

console.log (numeroSecreto); 

function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector (elemento);
elementoHTML.innerHTML = texto
}

function verificarIntento() {
  let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
  
  if(numeroDeUsuario === numeroSecreto){
    asignarTextoElemento("p",`¡Acertaste el número! lo lograste en ${intentos} ${(intentos=== 1 ? "intento" : "intentos")}`)
    document.getElementById("reiniciar").removeAttribute("disabled");
  }
  else {
    //El usuario no acertó
    if (numeroDeUsuario > numeroSecreto) {
      asignarTextoElemento ("p", "el número secreto es menor")
    } 
    else 
      { asignarTextoElemento ("p", "el número secreto es mayor")}  
     
     intentos++;
     limpiarBoton();
 }
  return;
}


function limpiarBoton(){
  document.querySelector("#valorUsuario").value = ""; 
   
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // Si ya se lleno la lista con los 10 números
    if (listaNumerosSorteados.length == numeroMaximo) {
     asignarTextoElemento ("p", "Ya se sortearon todos los números posibles")
    } 
    else
      //Si el número generado está incluido en la lista
      if (listaNumerosSorteados.includes(numeroGenerado)){
          return generarNumeroSecreto();
      } else { 
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado
      }
}
 
function  condicionesIniciales() {
asignarTextoElemento("h1", "Bienvenido al juego del número secreto")
asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`)
numeroSecreto = generarNumeroSecreto();
intentos =1;

  }


function reiniciarJuego() {
  //Limpiar Caja
  limpiarBoton();
  //Indicar mensaje de numero
  //Generar el nuevo aleatorio
  //Inicializar el número de intentos
  condicionesIniciales();
   //Dejar el boton de nuevo juego deshabilitado
  document.querySelector("#reiniciar").setAttribute("disabled","true"); 
}


condicionesIniciales();