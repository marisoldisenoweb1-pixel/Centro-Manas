// Obtener el botón
const botonSubir = document.getElementById("btn-subir");

// Mostrar el botón cuando el usuario baja 300px
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        botonSubir.style.display = "block";
        botonSubir.style.animation = "fadeIn 0.5s";
    } else {
        botonSubir.style.display = "none";
    }
};

// Al hacer clic, sube suavemente al inicio
botonSubir.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});