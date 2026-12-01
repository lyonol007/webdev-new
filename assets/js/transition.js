window.addEventListener("scroll", function() {
    const image = document.querySelector(".transition-img");

    if(image && !window.matchMedia("(prefers-reduced-motion: reduce").matches){
        let scroll = window.scrollY;

        image.style.transform = `translateY(${scroll * 0.3}px)`;
}
});