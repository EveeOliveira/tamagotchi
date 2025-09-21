import Pet from "./classes/pet.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const pet = new Pet(canvas);

const fomePet = document.querySelector(".fome--value");
const felicidadePet = document.querySelector(".felicidade--value");
const energiaPet = document.querySelector(".energia--value");

let lastTime = 0;

let fomeTimer = 0;
let felicidadeTimer = 0;
let energiaTimer = 0;

const INTERVALO_FOME = 5000;
const INTERVALO_FELICIDADE = 10000;
const INTERVALO_ENERGIA = 15000;

let checkFome = false;

const gameLoop = (currentTime) => {
    pet.draw(ctx);

    if(lastTime === 0){
        lastTime = currentTime;
        requestAnimationFrame(gameLoop);
        return;
    }

    const deltaTime = currentTime - lastTime;
    lastTime = currentTime;

    fomeTimer = fomeTimer + deltaTime;
    felicidadeTimer += deltaTime;
    energiaTimer += deltaTime;

    if(fomeTimer > INTERVALO_FOME){
        pet.fome += 1;
        fomeTimer -= INTERVALO_FOME;
    }
    
    if(felicidadeTimer > INTERVALO_FELICIDADE){
        pet.felicidade -= 1;
        felicidadeTimer -= INTERVALO_FELICIDADE;
    }

    if(energiaTimer > INTERVALO_ENERGIA){
        pet.energia -= 1;
        energiaTimer -= INTERVALO_ENERGIA;
    }

    fomePet.innerHTML = pet.fome;
    felicidadePet.innerHTML = pet.felicidade;
    energiaPet.innerHTML = pet.energia;

    if(pet.fome === 100){
        checkFome == true;
        alert("Você Perdeu!")
    } else {
        requestAnimationFrame(gameLoop);
    }

    
}

if(checkFome == false){
    requestAnimationFrame(gameLoop);
}

const btnAlimentar = document.querySelector("#btn-alimentar");
const btnBrincar = document.querySelector("#btn-brincar");
const btnDormir = document.querySelector("#btn-dormir");

btnAlimentar.addEventListener('click', () => {
    if(pet.fome > 0){
        pet.fome -= 1;
    }
});

btnBrincar.addEventListener('click', () => {
    if(pet.felicidade < 100){
        pet.felicidade += 1;
    }
});

btnDormir.addEventListener('click', () => {
    if(pet.energia < 100){
        pet.energia += 1;
    }
});