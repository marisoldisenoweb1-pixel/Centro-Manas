document.addEventListener("DOMContentLoaded", () => {

    const imagenes=[
        'img/catalogo/Portadapxf.JPG',
        'img/catalogo/1200cursoshasta5.JPG',
        'img/catalogo/2000cursos6a12.JPG',
        'img/catalogo/3200cursos13a18.JPG',
        'img/catalogo/500segundodias.JPG',
        'img/catalogo/500cumple.JPG',
        'img/catalogo/100gratuitas.JPG',
        'img/catalogo/15003cursos.JPG',
        'img/catalogo/100x100asistenciamasde6hs.JPG',
        'img/catalogo/150resultadomas90.JPG',
        'img/catalogo/1000referido.JPG',
        'img/catalogo/100encuesta.JPG',
        'img/catalogo/500testimonio.JPG',
        'img/catalogo/700linkedin.JPG',
    ]

    let i= 0;
    const viewer = document.getElementById('viewer')
    const prev = document.getElementById('prev')
    const next = document.getElementById('next')

    function mostrar(){
        viewer.src = imagenes[i];
    }

    /* Botón anterior
    - Disminuir el índice (i-1)
    - Sumar imagenes.lengt para evitar valores negativos
    - Aplicar el módulo (%) para mantener siempre entre 0 y (lenght -1)
    -llamar a mostrar ()para actualizar el src de la <img src="">
    */

    prev.addEventListener('click', () => {
        i= (i -1 + imagenes.length) % imagenes.length
        mostrar()
    })

        next.addEventListener('click', () => {
        i= (i +1) % imagenes.length
        mostrar()
    })


})