const grid = document.querySelector('.grid');

let draw = false;
document.body.addEventListener('mousedown', () => {
    draw = true;
});
document.body.addEventListener('mouseup', () => {
    draw = false;
});

let currS = 16;

const sizeSlider = document.getElementById('size-slider');
const sizeLabel = document.getElementById('size-label');

sizeSlider.addEventListener('input', () => {
    sizeLabel.textContent = `${sizeSlider.value} x ${sizeSlider.value}`;
});

function createG(size) {
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    for (let i = 0; i < size * size; i++) {
        const sq = document.createElement('div');
        sq.classList.add('square');
        grid.appendChild(sq);
        sq.id = 
        sq.setAttribute('graycode', 0);

        sq.addEventListener('mouseover', () => {
            if (draw) change(sq);
        });
        sq.addEventListener('mousedown', () => change(sq));
    }
}

createG(16);

sizeSlider.addEventListener('input', () => {
    const ns = sizeSlider.value;
    sizeLabel.textContent = `${ns} x ${ns}`;
    currS = ns;
    createG(ns);
});

const colorpick = document.getElementById('colorpicker'); 
let currC = '#4f2828';
const dark = document.getElementById('dark');
const rain = document.getElementById('rain');
const gray = document.getElementById('gray');
const erase = document.getElementById('erase');
const clear = document.getElementById('clear');
let mode = 0; //0 : constant_color(dark, pick, erase), 1: rainbow, 2: grey

colorpick.addEventListener('input', (e) => {              
    const chosenColor = e.target.value;
    currC = chosenColor;
    mode = 0;
    console.log("Current color", currC);
});

dark.addEventListener("click", () => {
    currC = "#4f2828";
    mode = 0;
    console.log("Current color", currC);
});

erase.addEventListener("click", () => {
    currC = "#ffffff";
    mode = 0;
    console.log("Current color", currC);
});

rain.addEventListener("click", () => {
    mode = 1;
    console.log("Current color", "rain");
});

gray.addEventListener("click", () => {
    mode = 2;
    console.log("Current color", "gray");
});

clear.addEventListener("click", () => {
    grid.innerHTML = '';
    createG(currS);
});

function grayC(code){
    const val = 255 - (code * 25.5); 
    const hex = Math.round(val).toString(16).padStart(2, '0');
    return `#${hex}${hex}${hex}`;
}

function change(sq){
    if(mode == 0){
        sq.style.backgroundColor = currC;
        sq.setAttribute('graycode', 0);
    }
    else if(mode == 1){
        sq.style.backgroundColor = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
        sq.setAttribute('graycode', 0);
    }
    else{
        let currCode = parseInt(sq.getAttribute('graycode'));
        if (currCode < 10) {
            currCode += 1;
            sq.style.backgroundColor = grayC(currCode);
            console.log(currCode);
            sq.setAttribute('graycode', currCode);
        }
    }
    
}
