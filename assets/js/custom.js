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