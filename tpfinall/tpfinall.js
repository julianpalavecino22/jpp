let objJuego;
let pantallas;
let imgFondo;
let imgPersonaje;
let imgMoneda;
let imgArbol;


function preload() {
  imgFondo = loadImage("data/fondo1.png");
  imgPersonaje = loadImage("data/personaje.png");
  imgMoneda = loadImage("data/moneda.png");
  imgArbol = loadImage("data/arbol.png");
  Logo = loadImage("data/logo.png");
  Phineas = loadImage("data/phineas.png");

}

function setup() {
  createCanvas(640, 480);

  objJuego = new juego();
  pantallas = new Pantallas();  
}

function draw() {
  pantallas.dibujar();  
}

function keyPressed() {
  pantallas.keyPressed(keyCode);
}
