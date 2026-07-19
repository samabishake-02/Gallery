const images = document.querySelectorAll(".gallery img");

let currentIndex = 0;

function openImage(index){
    currentIndex = index;

    document.getElementById("popup").style.display = "flex";

    document.getElementById("popupImage").src =
        images[currentIndex].src;
}

function closeImage(){
    document.getElementById("popup").style.display = "none";
}

function nextImage(){
    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    document.getElementById("popupImage").src =
        images[currentIndex].src;
}

function previousImage(){
    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    document.getElementById("popupImage").src =
        images[currentIndex].src;
}

function filterImages(category){

    const allImages =
        document.querySelectorAll(".gallery img");

    allImages.forEach(img => {

        if(category === "all"){
            img.style.display = "block";
        }
        else if(img.classList.contains(category)){
            img.style.display = "block";
        }
        else{
            img.style.display = "none";
        }

    });
}