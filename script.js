const libro = document.querySelector(".libro");
const contador = document.getElementById("contador");

const pageFlip = new St.PageFlip(libro, {
    width: 450,
    height: 600,
    size: "stretch",
    minWidth: 315,
    maxWidth: 900,
    minHeight: 420,
    maxHeight: 650,
    showCover: false,
    mobileScrollSupport: false,
    drawShadow: true,
    flippingTime: 700,
    usePortrait: true,
    startPage: 0,
    disableFlipByClick: false
});

pageFlip.loadFromHTML(document.querySelectorAll(".pagina"));

function actualizarContador(){
    const actual = pageFlip.getCurrentPageIndex() + 1;
    const total = pageFlip.getPageCount();

    contador.textContent = `Página ${actual} de ${total}`;
    document.title = `Página ${actual} de ${total} - Panage`;
}

function siguientePagina(){
    pageFlip.flipNext();
}

function anteriorPagina(){
    pageFlip.flipPrev();
}

pageFlip.on("flip", actualizarContador);

document.addEventListener("keydown", (e) => {
    if(e.key === "ArrowRight") siguientePagina();
    if(e.key === "ArrowLeft") anteriorPagina();
});

actualizarContador();