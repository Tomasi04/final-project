// global
let viz = document.querySelector("#canvas");

let savedPieces = [];
let gallery = document.getElementById("gallery");

let square = document.querySelector("#square");
let squareColor = document.querySelector("#squareColor")
let squareCount = document.querySelector("#squareCount");
let squareScale = document.querySelector("#squareScale");
let squarePosition = document.querySelector("#squarePosition");
let squareOpacity = document.querySelector("#squareOpacity");

let circle = document.querySelector("#circle");
let circleColor = document.querySelector("#circleColor")
let circleCount = document.querySelector("#circleCount");
let circleScale = document.querySelector("#circleScale");
let circlePosition = document.querySelector("#circlePosition");
let circleOpacity = document.querySelector("#circleOpacity");

let triangle = document.querySelector("#triangle");
let triangleColor = document.querySelector("#triangleColor")
let triangleCount = document.querySelector("#triangleCount");
let triangleScale = document.querySelector("#triangleScale");
let trianglePosition = document.querySelector("#trianglePosition");
let triangleOpacity = document.querySelector("#triangleOpacity");

let generateShapes = document.getElementById("generate");
let record = document.getElementById("record");
let clearCanvasBtn = document.getElementById("clearCanvas");
let clearGalleryBtn = document.getElementById("clearGallery");

let recordedOutput = "";
let lastOutput = "";

// https://coolors.co/palette/ebd4cb-da9f93-b6465f-890620-2c0703
let cherryBlossom = ["EBD4CB", "DA9F93", "B6465F", "890620", "2C0703"];

// https://coolors.co/palette/00a6fb-0582ca-006494-003554-051923
let blueLagoon = ["00A6FB", "0582CA", "006494", "003554", "051923"];

// https://coolors.co/palette/f4e409-eeba0b-c36f09-a63c06-710000 
let sunsetGlow = ["F4E409", "EEBA0B", "C36F09", "A63C06", "710000"];

// generate
function generate() {
    let output = '';

    let canvasW = viz.clientWidth;
    let canvasH = viz.clientHeight;
    
    let size = canvasW * .10;

    function getColor(currentColor) {
        let color = "";

        if(currentColor.value=="Cherry Blossom") {
            color = randomFromArray(cherryBlossom);
            }
            else if(currentColor.value=="Blue Lagoon") {
                color = randomFromArray(blueLagoon);
            }
            else if(currentColor.value=="Sunset Glow") {
                color = randomFromArray(sunsetGlow);
            }
            else {
                color = randomHex();
            }

        return color;
    }

    if(square.checked) {
        
        for (let i = 0; i < squareCount.value; i++) {
            

            // parameters
            let w = randomInt(size * .8, size * 1) * squareScale.valueAsNumber;
            let h = randomInt(size * .8, size * 1) * squareScale.valueAsNumber;

            // viewport center and offset
            let centerX = (canvasW * .5);
            let centerY = (canvasH * .5);
            let offsetX = squarePosition.valueAsNumber * 1.5;
            let offsetY = squarePosition.valueAsNumber;

            // random x,y position using center and offset
            let squareX = randomInt(centerX - offsetX, centerX + offsetX);
            let squareY = randomInt(centerY - offsetY, centerY + offsetY);

            // min/max scale
            let min = .5;
            let max = .1;
            // let points = `0,0 100,0 100,100 0,100`;
            let points = `
                        ${-randomInt(w * min, w * max)},${-randomInt(h * min, h * max)} 
                        ${randomInt(w * min, w * max)},${-randomInt(h * min, h * max)} 
                        ${randomInt(w * min, w * max)},${randomInt(h * min, h * max)} 
                        ${-randomInt(w * min, w * max)},${randomInt(h * min, h * max)} 
                        `;

                // 👉 change to output shapes for SVG
                output += `<polygon stroke="none" points="${points}" 
                        transform ="translate(${squareX},${squareY}) rotate(${randomInt(-1, 1)})" 
                        fill="#${getColor(squareColor)}" fill-opacity="${squareOpacity.value}" />`;
        
        }
    }
    
    if(circle.checked) {
        for (let i = 0; i < circleCount.value; i++) {

            // viewport center and offset
            let centerX = (canvasW * .5);
            let centerY = (canvasH * .5);
            let offsetX = circlePosition.valueAsNumber * 1.5;
            let offsetY = circlePosition.valueAsNumber;

                let circleX = randomInt(centerX - offsetX, centerX + offsetX);
                let circleY = randomInt(centerY - offsetY, centerY + offsetY);
                // CIRCLE
                    output += `<circle r="${randomInt(5, circleScale.value)}" fill="#${getColor(circleColor)}" fill-opacity="${circleOpacity.value}" cx="${circleX}" cy="${circleY}"></circle> `;
        }
    }
    
    if (triangle.checked) {
        for (let i = 0; i < triangleCount.valueAsNumber; i++) {

            let w = randomInt(size * .8, size * 1.2) * triangleScale.valueAsNumber;
            let h = randomInt(size * .8, size * 1.2) * triangleScale.valueAsNumber;

            let centerX = canvasW * .5;
            let centerY = canvasH * .5;
            let offsetX = trianglePosition.valueAsNumber * 1.5;
            let offsetY = trianglePosition.valueAsNumber;

            let triX = randomInt(centerX - offsetX, centerX + offsetX);
            let triY = randomInt(centerY - offsetY, centerY + offsetY);

            // min/max scale
            let min = .75;
            let max = .9;

            // three points: top, bottom-right, bottom-left (relative to 0,0)
            let points = `
                ${randomInt(-w * .1, w * .1)},${-randomInt(h * min, h * max)}
                ${randomInt(w * min, w * max)},${randomInt(h * min, h * max)}
                ${-randomInt(w * min, w * max)},${randomInt(h * min, h * max)}
            `;

            output += `<polygon stroke="none" points="${points}"
                transform="translate(${triX},${triY}) rotate(${randomInt(0, 360)})"
                fill="#${getColor(triangleColor)}" fill-opacity="${triangleOpacity.value}" />`;
        }
}
    // display
    lastOutput = output;
    viz.innerHTML = recordedOutput + output;
    // console.log(output)

    return output;
}

// listeners
window.addEventListener("load", generate);
window.addEventListener("keydown", (event)=>{
    if (event.code === "Space") {
        generate();
        event.preventDefault();
    }
});
viz.addEventListener("click", generate);
generateShapes.addEventListener("click", generate);
window.addEventListener("keydown", (event)=>{
    if (event.key === "1") {
        generate();
    }
});
record.addEventListener("click", recordCanvas);
window.addEventListener("keydown", (event)=>{
    if (event.key === "2") {
        recordCanvas();
    }
});
clearCanvasBtn.addEventListener("click", clearCanvas);
window.addEventListener("keydown", (event)=>{
    if (event.key === "3") {
        clearCanvas();
    }
});
clearGalleryBtn.addEventListener("click", clearGallery);
window.addEventListener("keydown", (event)=>{
    if (event.key === "5") {
        clearGallery();
    }
});

document.getElementById("save").addEventListener("click", saveToGallery);
window.addEventListener("keydown", (event)=>{
    if (event.key === "4") {
        saveToGallery();
    }
});

document.querySelectorAll(".shape").forEach(group => {
    let radios = group.querySelectorAll('input[type="radio"]');
    let sliders = group.querySelectorAll(".attr");

    let readout = document.createElement("div");
    readout.className = "readout";
    group.append(readout);

    function showChosen() {
        let radio = group.querySelector('input[type="radio"]:checked');

        sliders.forEach(s => {
            s.style.display = (s.id === radio.value) ? "block" : "none";
        });

        let slider = document.getElementById(radio.value);
        readout.textContent = radio.parentElement.textContent.trim() + ": " + slider.value;
    }

    radios.forEach(r => r.addEventListener("change", showChosen));
    sliders.forEach(s => s.addEventListener("input", showChosen));
    showChosen();
});

// helpers
function clearGallery() {
    savedPieces = [];
    renderGallery();
}

function saveToGallery() {
    let markup = viz.innerHTML;
    if (!markup.trim()) return;      // nothing on the canvas

    savedPieces.push({ w: viz.clientWidth, h: viz.clientHeight, markup });
    renderGallery();
}

function renderGallery() {
    gallery.innerHTML = savedPieces.map(p => `
        <div class="thumb">
            <svg viewBox="0 0 ${p.w} ${p.h}" xmlns="http://www.w3.org/2000/svg">${p.markup}</svg>
        </div>`).join("");
}

function recordCanvas() {
    recordedOutput += lastOutput;
}

function clearCanvas() {
    recordedOutput = '';
    lastOutput = '';
    viz.innerHTML = '';
}

function randomInt(min = 1, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function randomHex() {
    let hex = "", chars = "0123456789abcdef";
    for (let i = 0; i < 6; i++) {
        hex += chars[randomInt(0, chars.length - 1)];
    }
    return hex;
}

function randomFromArray(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
