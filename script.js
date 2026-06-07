const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");

function showImage(imageSrc, title) {

    modalImg.src = imageSrc;
    modalTitle.textContent = title;

    modal.style.display = "flex";

    document.body.style.overflow = "hidden";
}

function closeImage() {

    modal.style.display = "none";

    document.body.style.overflow = "auto";
}

modal.addEventListener("click", function(e){

    if(e.target === modal){
        closeImage();
    }

});

document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){
        closeImage();
    }

});