document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slides img');
    let indiceAtual = 0;

    function mostrarProximoSlide() {
        slides[indiceAtual].classList.remove('slide-ativo');

        indiceAtual = (indiceAtual + 1) % slides.length;

        slides[indiceAtual].classList.add('slide-ativo');
    }

    setInterval(mostrarProximoSlide, 5000);
});