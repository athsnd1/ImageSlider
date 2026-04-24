const imageArea = document.querySelector(".img-display-area");
const prevBtn = document.querySelector("#backward-btn");
const resetBtn = document.querySelector("#reset-btn");
const nextBtn = document.querySelector("#forward-btn");
const fileInput = document.querySelector("#file-input");
const infoArea = document.querySelector("#info-area");

let imageArray = [];
let currentIndex = 0;

function showImage(index) {
    const file = imageArray[index];
    if (!file) return;

    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.alt = file.name;
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover"; 
    img.onload = () => URL.revokeObjectURL(img.src);
    imageArea.innerHTML = '';
    imageArea.appendChild(img);
}

fileInput.addEventListener('change', (event) => {
    const selectedFiles = Array.from(event.target.files);
    const imagesOnly = selectedFiles.filter(file => file.type.startsWith('image/'));

    if (imagesOnly.length === 0) {
        infoArea.textContent = 'Please select an image file.';
        return;
    }

    imageArray = [...imageArray, ...imagesOnly];
    currentIndex = imageArray.length - 1;
    infoArea.textContent = '';
    showImage(currentIndex);
    fileInput.value = '';
});

function backwardAction(){
    if(imageArray.length === 0){
        infoArea.textContent = "No images selected!";
        return;
    }
    currentIndex -= 1;
    showImage(currentIndex);
}

function forwardAction(){
    if(imageArray.length === 0){
        infoArea.textContent = "No images selected!";
        return;
    }
    currentIndex += 1;
    showImage(currentIndex);
}

function resetAction(){
    imageArea.innerHTML = "";
    imageArray = [];
    currentIndex = 0;
    infoArea.textContent = '';
}