document.addEventListener("DOMContentLoaded", () => {

    const artworks = document.querySelectorAll(".artwork img");

    if (!artworks.length) return;

    const lightbox = document.getElementById("lightbox");

    const overlay = lightbox.querySelector(".lightbox-overlay");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");

    const image = lightbox.querySelector(".lightbox-image");

    const title = lightbox.querySelector(".lightbox-title");
    const year = lightbox.querySelector(".lightbox-year");
    const technique = lightbox.querySelector(".lightbox-technique");
    const size = lightbox.querySelector(".lightbox-size");

    let current = 0;


    function updateLightbox(index){

        current = index;

        const artwork = artworks[index];

        image.src = artwork.src;
        image.alt = artwork.alt;

        title.textContent = artwork.dataset.title || "";
        year.textContent = artwork.dataset.year || "";
        technique.textContent = artwork.dataset.technique || "";
        size.textContent = artwork.dataset.size || "";

    }


    function openLightbox(index){

        updateLightbox(index);

        lightbox.classList.add("open");

        document.body.style.overflow = "hidden";

    }


    function closeLightbox(){

        lightbox.classList.remove("open");

        document.body.style.overflow = "";

    }


    artworks.forEach((artwork,index)=>{

        artwork.addEventListener("click",()=>{

            openLightbox(index);

        });

    });


    nextBtn.addEventListener("click",()=>{

        current++;

        if(current >= artworks.length){

            current = 0;

        }

        updateLightbox(current);

    });


    prevBtn.addEventListener("click",()=>{

        current--;

        if(current < 0){

            current = artworks.length - 1;

        }

        updateLightbox(current);

    });


    closeBtn.addEventListener("click",closeLightbox);

    overlay.addEventListener("click",closeLightbox);


    document.addEventListener("keydown",(e)=>{

        if(!lightbox.classList.contains("open")) return;

        if(e.key==="Escape"){

            closeLightbox();

        }

        if(e.key==="ArrowRight"){

            nextBtn.click();

        }

        if(e.key==="ArrowLeft"){

            prevBtn.click();

        }

    });

});