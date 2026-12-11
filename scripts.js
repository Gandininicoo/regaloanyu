// Registrar el plugin ScrollTrigger de GSAP
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {

    // 1. Animación inicial de la portada
    const heroTl = gsap.timeline();
    heroTl
        .from(".hero .subtitle", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        })
        .from(".hero h1", {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.5")
        .from(".hero p", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.6")
        .from(".scroll-indicator", {
            opacity: 0,
            duration: 0.8
        }, "-=0.4");

    // 2. Animación al hacer scroll para cada una de las 6 etapas
    const stages = gsap.utils.toArray(".stage");

    stages.forEach((stage) => {
        const photos = stage.querySelectorAll(".photo-card");
        const textBox = stage.querySelector(".text-box");
        const isReverse = stage.classList.contains("reverse");

        // Timeline vinculada al scroll de cada etapa
        const stageTl = gsap.timeline({
            scrollTrigger: {
                trigger: stage,
                start: "top 78%",      // Empieza cuando la sección entra al 78% de la pantalla
                end: "bottom 20%",
                toggleActions: "play none none reverse" // Se reproduce al bajar y revierte suave al subir
            }
        });

        // Las 3 fotos aparecen una tras otra con un ligero efecto de escala y flotación
        stageTl.from(photos, {
            y: 60,
            opacity: 0,
            scale: 0.9,
            duration: 0.85,
            stagger: 0.2, // 0.2s de diferencia entre cada una de las 3 fotos
            ease: "back.out(1.2)"
        })
        // La caja de texto desliza suavemente desde su costado
        .from(textBox, {
            x: isReverse ? -50 : 50,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out"
        }, "-=0.55");
    });

    // 3. Animación del mensaje final
    gsap.from(".footer p", {
        scrollTrigger: {
            trigger: ".footer",
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        scale: 0.85,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
});