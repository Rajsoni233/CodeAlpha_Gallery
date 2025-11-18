let currentCategory = "nature"; 
let currentImg = 1;

// OPEN LIGHTBOX
function openLightbox(category, imgNumber) {
    currentCategory = category;
    currentImg = imgNumber;

    updateImage();
    document.getElementById("lightbox").style.display = "flex";
}

// UPDATE IMAGE SOURCE
function updateImage() {
    let src = "";

    if (currentCategory === "travel") src = `${currentImg}.jpg`;
    else if (currentCategory === "animals") src = `a${currentImg}.jpg`;
    else if (currentCategory === "nature") src = `download${currentImg}.jpg`;

    document.getElementById("lightbox-img").src = src;
}

// CLOSE LIGHTBOX
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// NEXT IMAGE
function nextImage() {
    if (currentCategory === "travel") currentImg = currentImg < 10 ? currentImg + 1 : 1;
    else if (currentCategory === "animals") currentImg = currentImg < 10 ? currentImg + 1 : 1;
    else if (currentCategory === "nature") currentImg = currentImg < 24 ? currentImg + 1 : 1;

    updateImage();
}

// PREVIOUS IMAGE
function prevImage() {
    if (currentCategory === "travel") currentImg = currentImg > 1 ? currentImg - 1 : 10;
    else if (currentCategory === "animals") currentImg = currentImg > 1 ? currentImg - 1 : 10;
    else if (currentCategory === "nature") currentImg = currentImg > 1 ? currentImg - 1 : 24;

    updateImage();
}

// FILTER IMAGES
function filterImages(category) {
    const boxes = document.querySelectorAll('.img-box');

    boxes.forEach(box => {
        if (category === 'all' || box.classList.contains(category)) {
            box.style.display = 'block';
        } else {
            box.style.display = 'none';
        }
    });
}
