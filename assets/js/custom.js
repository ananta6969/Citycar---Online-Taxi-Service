$(document).ready(function () {

    // Sidebar open/close
    $(".header .bx-menu").click(function () {
        $(".nav-links").css("right", "0");
    });
    $(".nav-links .bx-x").click(function () {
        $(".nav-links").css("right", "-100%");
    });

    // Accordion dropdown for main menu
    $(".links > li > .arrow").click(function (e) {
        e.preventDefault();
        e.stopPropagation();

        let $submenu = $(this).siblings(".sub-menu");

        // Close all other open menus
        $(".links > li .sub-menu").not($submenu).slideUp(400);
        $(".links > li").not($(this).parent()).removeClass("active");

        // Toggle this one
        $(this).parent().toggleClass("active");
        $submenu.stop(true, true).slideToggle(400);
    });

    // Accordion dropdown for nested submenu ("More")
    $(".more-arrow").click(function (e) {
        e.preventDefault();
        e.stopPropagation();

        let $submenu = $(this).closest(".more").find(".more-sub-menu");

        // Close other nested menus
        $(".more-sub-menu").not($submenu).slideUp(400);
        $(".more").not($(this).closest(".more")).removeClass("active");

        // Toggle this one
        $(this).closest(".more").toggleClass("active");
        $submenu.stop(true, true).slideToggle(400);
    });

});

// search box open / close
$(document).ready(function () {
    $(".search-box a").click(function (e) {
        e.preventDefault();
        e.stopPropagation();
        $(".input-box").toggleClass("active");
    });

    // close when clicking outside
    $(document).click(function (e) {
        if (!$(e.target).closest(".input-box form").length) {
            $(".input-box").removeClass("active");
        }
    });
});




$(window).scroll(function () {
    if ($(window).scrollTop() >= 50) {
        $('.header').addClass('sticky');
    }
    else {
        $('header').removeClass('sticky');
    }
});




$('.js-banner-slider').slick({
    dots: false,
    infinite: true,
    fade: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
});


$('.js-pricing-slider').slick({
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
            }
        },
        {
            breakpoint: 767,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
    ]
});


$('.js-testimonials-slider').slick({
    dots: true,
    infinite: true,
    fade: false,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
});


// accordion js....
$(document).ready(function () {
    $(".at-title").click(function () {
        $(this)
            .toggleClass("active")
            .next(".at-tab")
            .slideToggle()
            .parent()
            .siblings()
            .find(".at-tab")
            .slideUp()
            .prev()
            .removeClass("active");
    });
});


// Images parallax
gsap.utils.toArray('.gsap-parallax').forEach(container => {
    const img = container.querySelector('img');

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: container,
            scrub: true,
            pin: false,
        }
    });

    tl.fromTo(img, {
        yPercent: -25,
        ease: 'none'
    }, {
        yPercent: 25,
        ease: 'none'
    });
});



//  Text Reveal animation on scroll //

gsap.registerPlugin(ScrollTrigger);

const splitTypes = document.querySelectorAll('.reveal-type');

splitTypes.forEach((char) => {
    const bg = char.dataset.bgColor;
    const fg = char.dataset.fgColor;

    const text = new SplitType(char, { types: 'chars' });

    text.chars.forEach(c => c.style.display = "inline-block");

    gsap.fromTo(
        text.chars,
        {
            color: bg,
            scale: 0.85,   // start slightly smaller for smoother growth
            opacity: 0.2,  // softer fade start
        },
        {
            color: fg,
            scale: 1,      // natural scale
            opacity: 1,
            duration: 1.5, // slower, smoother motion
            ease: "power2.out", // very fluid easing
            stagger: {
                each: 0.06, // slower reveal per letter
                from: "start",
            },
            scrollTrigger: {
                trigger: char,
                start: "top 80%",
                end: "top 20%",
                scrub: true,
                markers: false,
                toggleActions: "play play reverse reverse",
            }
        }
    );
});