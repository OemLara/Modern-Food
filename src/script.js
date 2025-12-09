$(document).ready(function() {
    // 1. Lógica do Menu Mobile
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        // Troca o ícone de 'bars' para 'x' (fechar)
        $('#mobile_btn').find('i').toggleClass('fa-xmark');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    // 2. Lógica do Scroll e Header Sticky
    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop();
        
        // Efeito de sombra/classe ao rolar o suficiente
        if (scrollPosition > 50) {
            header.addClass('scrolled');
        } else {
            header.removeClass('scrolled');
        }
        
        // 3. Lógica de Navegação Ativa (Highlighting)
        let activeSectionIndex = 0;
        const headerHeight = header.outerHeight();

        sections.each(function(i) {
            const section = $(this);
            // Ajuste a seçãoTop subtraindo a altura do header
            const sectionTop = section.offset().top - headerHeight - 20; 
            const sectionBottom = sectionTop + section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false; // Sai do loop 'each'
            }
        });

        // Remove 'active' de todos e adiciona ao item correto
        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

    // 4. ScrollReveal (Animações de entrada na tela)
    // Inicialização da animação da Home
    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 1500,
        distance: '30%',
        easing: 'cubic-bezier(0.5, 0, 0, 1)'
    });
    
    // Animação em cascata para os pratos
    ScrollReveal().reveal('.dish', {
        origin: 'bottom',
        duration: 1000,
        distance: '10%',
        interval: 100, // Cada item aparece com um pequeno atraso
        easing: 'cubic-bezier(0.5, 0, 0, 1)'
    });

    // Animação dos Testemunhos
    ScrollReveal().reveal('#testimonial_chef', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    });

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 1000,
        distance: '20%',
        interval: 150
    });
});