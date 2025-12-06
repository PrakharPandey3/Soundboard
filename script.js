const sounds = [
    "bark.mp3",
    "meow.mp3",
    "clap.mp3",
    "siren.mp3",
    "airhorn.mp3",
    "quack.mp3"
];
let volume = 0.5;  
const slider = document.getElementById("myRange");
slider.value = volume * 100;

slider.addEventListener("input", function() {
    volume = slider.value / 100; 
    console.log("Volume:", volume);
});

const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
    box.addEventListener("click", function(){
        const index = box.dataset.index;
        const audio = new Audio(sounds[index]);
        audio.volume = volume;
        audio.play();
    });
});
