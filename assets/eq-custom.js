$(document).ready(function () {
    // Header js start here
    $(document).on('click', '.js-header-humberger', function () {
        // $(this).parents('.eq-header__right').find('.eq-header__nav').toggleClass('open-sidebar');
        $(this).parents('.eq-header__wrap').find('.eq-header__nav').toggleClass('open-sidebar');
        $('body').toggleClass('scroll-hide')
        $(this).toggleClass('active');
    });
    $(document).on('click', '.eq-header__nav-link > li > svg', function () {
        $(this).parents('li').find('.eq-header__sub-menu').addClass('opan-menu');
    });
    $(document).on('click', '.back-to-menu', function () {
        $(this).parents('li').find('.eq-header__sub-menu').removeClass('opan-menu');
    });
    // Header js end here 

    // ja-as-featured-in-slider start here
    if ($('.ja-as-featured-in-slider').length > 0) {
        $('.ja-as-featured-in-slider').slick({
            slidesToShow: 5,
            slidesToScroll: 1,
            infinite: false,
            arrows: true,
            variableWidth: true,
            prevArrow: '<button type="button" class="prev-arrow"><svg width="14" height="24" viewBox="0 0 14 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 12C1 12.2557 1.09775 12.5117 1.293 12.707L11.2929 22.7069C11.6837 23.0976 12.3164 23.0976 12.7069 22.7069C13.0974 22.3162 13.0977 21.6834 12.7069 21.2929L3.41399 12L12.7069 2.707C13.0977 2.31626 13.0977 1.68351 12.7069 1.29301C12.3162 0.902514 11.6834 0.902264 11.2929 1.29301L1.293 11.293C1.09775 11.4882 1 11.7442 1 12Z" fill="#0B1E4C" fill-opacity="0.35"/><path d="M1.11117 12.8888C0.865815 12.6434 0.742857 12.3212 0.742857 12C0.742857 11.6787 0.865815 11.3565 1.11117 11.1111L11.1111 1.11124C11.6021 0.61989 12.3977 0.620392 12.8887 1.11112C13.38 1.60209 13.3799 2.3977 12.8888 2.88883L3.77764 12L12.8887 21.111C12.8887 21.111 12.8887 21.1111 12.8888 21.1111C13.3801 21.6021 13.3795 22.3976 12.8888 22.8887C12.3979 23.3799 11.6023 23.3799 11.1111 22.8887L1.11117 12.8888Z" stroke="#0B1E4C" stroke-opacity="0.35" stroke-width="0.514286"/></svg></button>',
            nextArrow: '<button type="button" class="next-arrow"><svg width="14" height="24" viewBox="0 0 14 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 12C13 12.2557 12.9023 12.5117 12.707 12.707L2.70705 22.7069C2.31631 23.0976 1.68356 23.0976 1.29306 22.7069C0.902563 22.3162 0.902313 21.6834 1.29306 21.2929L10.586 12L1.29306 2.707C0.902313 2.31626 0.902313 1.68351 1.29306 1.29301C1.68381 0.902514 2.31656 0.902264 2.70705 1.29301L12.707 11.293C12.9023 11.4882 13 11.7442 13 12Z" fill="#0B1E4C" fill-opacity="0.35"/><path d="M12.8888 12.8888C13.1342 12.6434 13.2571 12.3212 13.2571 12C13.2571 11.6787 13.1342 11.3565 12.8888 11.1111L2.88894 1.11124C2.3979 0.61989 1.60234 0.620392 1.11129 1.11112C0.620013 1.60209 0.620097 2.3977 1.11123 2.88883L10.2224 12L1.11129 21.111C1.11127 21.111 1.11125 21.1111 1.11123 21.1111C0.61994 21.6021 0.62046 22.3976 1.11118 22.8887C1.60214 23.3799 2.39774 23.3799 2.88888 22.8887L12.8888 12.8888Z" stroke="#0B1E4C" stroke-opacity="0.35" stroke-width="0.514286"/></svg></button>',
            responsive: [
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 4,
                        infinite: true
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 3,
                        infinite: true,
                        arrows: false,
                        autoplay: true,
                        autoplaySpeed: 0,
                        speed: 3000,
                        cssEase: "linear"
                    }
                }
            ]
        });
    }
    // ja-as-featured-in-slider End here

    // js-our-bestselling-products start here
    // if ($('.js-our-bestselling-products').length > 0) {
    //     $('.js-our-bestselling-products').slick({
    //         slidesToShow: 3,
    //         slidesToScroll: 1,
    //         infinite: true,
    //         arrows: true,
    //         prevArrow: '<button type="button" class="prev-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" transform="matrix(-1 0 0 1 48 0.70166)" fill="#CED2DB"/><path d="M35 23.7017C35.5523 23.7017 36 24.1494 36 24.7017C36 25.2539 35.5523 25.7017 35 25.7017V23.7017ZM12.2929 25.4088C11.9024 25.0182 11.9024 24.3851 12.2929 23.9946L18.6569 17.6306C19.0474 17.2401 19.6805 17.2401 20.0711 17.6306C20.4616 18.0211 20.4616 18.6543 20.0711 19.0448L14.4142 24.7017L20.0711 30.3585C20.4616 30.749 20.4616 31.3822 20.0711 31.7727C19.6805 32.1633 19.0474 32.1633 18.6569 31.7727L12.2929 25.4088ZM35 25.7017L13 25.7017V23.7017L35 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
    //         nextArrow: '<button type="button" class="next-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24.7017" r="24" fill="#CED2DB"/><path d="M13 23.7017C12.4477 23.7017 12 24.1494 12 24.7017C12 25.2539 12.4477 25.7017 13 25.7017V23.7017ZM35.7071 25.4088C36.0976 25.0182 36.0976 24.3851 35.7071 23.9946L29.3431 17.6306C28.9526 17.2401 28.3195 17.2401 27.9289 17.6306C27.5384 18.0211 27.5384 18.6543 27.9289 19.0448L33.5858 24.7017L27.9289 30.3585C27.5384 30.749 27.5384 31.3822 27.9289 31.7727C28.3195 32.1633 28.9526 32.1633 29.3431 31.7727L35.7071 25.4088ZM13 25.7017L35 25.7017V23.7017L13 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
    //         responsive: [
    //             {
    //                 breakpoint: 991,
    //                 settings: {
    //                     slidesToShow: 2
    //                 }

    //             },
    //             {
    //                 breakpoint: 767,
    //                 settings: {
    //                     slidesToShow: 1
    //                 }
    //             }
    //         ]
    //     });
    // }
    // js-our-bestselling-products End here
// js-our-bestselling-products start here
if ($('.js-our-bestselling-products-home').length > 0) {
    $('.js-our-bestselling-products-home').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        arrows: true,
        prevArrow: '<button type="button" class="prev-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" transform="matrix(-1 0 0 1 48 0.70166)" fill="#CED2DB"/><path d="M35 23.7017C35.5523 23.7017 36 24.1494 36 24.7017C36 25.2539 35.5523 25.7017 35 25.7017V23.7017ZM12.2929 25.4088C11.9024 25.0182 11.9024 24.3851 12.2929 23.9946L18.6569 17.6306C19.0474 17.2401 19.6805 17.2401 20.0711 17.6306C20.4616 18.0211 20.4616 18.6543 20.0711 19.0448L14.4142 24.7017L20.0711 30.3585C20.4616 30.749 20.4616 31.3822 20.0711 31.7727C19.6805 32.1633 19.0474 32.1633 18.6569 31.7727L12.2929 25.4088ZM35 25.7017L13 25.7017V23.7017L35 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
        nextArrow: '<button type="button" class="next-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24.7017" r="24" fill="#CED2DB"/><path d="M13 23.7017C12.4477 23.7017 12 24.1494 12 24.7017C12 25.2539 12.4477 25.7017 13 25.7017V23.7017ZM35.7071 25.4088C36.0976 25.0182 36.0976 24.3851 35.7071 23.9946L29.3431 17.6306C28.9526 17.2401 28.3195 17.2401 27.9289 17.6306C27.5384 18.0211 27.5384 18.6543 27.9289 19.0448L33.5858 24.7017L27.9289 30.3585C27.5384 30.749 27.5384 31.3822 27.9289 31.7727C28.3195 32.1633 28.9526 32.1633 29.3431 31.7727L35.7071 25.4088ZM13 25.7017L35 25.7017V23.7017L13 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2
                }

            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });
}
    // js-our-customers-saying-slider start here
    if ($('.js-our-customers-saying-slider').length > 0) {
        $('.js-our-customers-saying-slider').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: false,
            arrows: true,
            dots: true,
            prevArrow: '<button type="button" class="prev-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" transform="matrix(-1 0 0 1 48 0.70166)" fill="#CED2DB"/><path d="M35 23.7017C35.5523 23.7017 36 24.1494 36 24.7017C36 25.2539 35.5523 25.7017 35 25.7017V23.7017ZM12.2929 25.4088C11.9024 25.0182 11.9024 24.3851 12.2929 23.9946L18.6569 17.6306C19.0474 17.2401 19.6805 17.2401 20.0711 17.6306C20.4616 18.0211 20.4616 18.6543 20.0711 19.0448L14.4142 24.7017L20.0711 30.3585C20.4616 30.749 20.4616 31.3822 20.0711 31.7727C19.6805 32.1633 19.0474 32.1633 18.6569 31.7727L12.2929 25.4088ZM35 25.7017L13 25.7017V23.7017L35 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            nextArrow: '<button type="button" class="next-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24.7017" r="24" fill="#CED2DB"/><path d="M13 23.7017C12.4477 23.7017 12 24.1494 12 24.7017C12 25.2539 12.4477 25.7017 13 25.7017V23.7017ZM35.7071 25.4088C36.0976 25.0182 36.0976 24.3851 35.7071 23.9946L29.3431 17.6306C28.9526 17.2401 28.3195 17.2401 27.9289 17.6306C27.5384 18.0211 27.5384 18.6543 27.9289 19.0448L33.5858 24.7017L27.9289 30.3585C27.5384 30.749 27.5384 31.3822 27.9289 31.7727C28.3195 32.1633 28.9526 32.1633 29.3431 31.7727L35.7071 25.4088ZM13 25.7017L35 25.7017V23.7017L13 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            responsive: [
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 2
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        infinite: true
                    }
                }
            ]
        });
    }
    // js-our-customers-saying-slider end here

    // js-our-latest-blog-slider start here
    if ($('.js-our-latest-blog-slider').length > 0) {
        $('.js-our-latest-blog-slider').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            arrows: true,
            prevArrow: '<button type="button" class="prev-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" transform="matrix(-1 0 0 1 48 0.70166)" fill="#CED2DB"/><path d="M35 23.7017C35.5523 23.7017 36 24.1494 36 24.7017C36 25.2539 35.5523 25.7017 35 25.7017V23.7017ZM12.2929 25.4088C11.9024 25.0182 11.9024 24.3851 12.2929 23.9946L18.6569 17.6306C19.0474 17.2401 19.6805 17.2401 20.0711 17.6306C20.4616 18.0211 20.4616 18.6543 20.0711 19.0448L14.4142 24.7017L20.0711 30.3585C20.4616 30.749 20.4616 31.3822 20.0711 31.7727C19.6805 32.1633 19.0474 32.1633 18.6569 31.7727L12.2929 25.4088ZM35 25.7017L13 25.7017V23.7017L35 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            nextArrow: '<button type="button" class="next-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24.7017" r="24" fill="#CED2DB"/><path d="M13 23.7017C12.4477 23.7017 12 24.1494 12 24.7017C12 25.2539 12.4477 25.7017 13 25.7017V23.7017ZM35.7071 25.4088C36.0976 25.0182 36.0976 24.3851 35.7071 23.9946L29.3431 17.6306C28.9526 17.2401 28.3195 17.2401 27.9289 17.6306C27.5384 18.0211 27.5384 18.6543 27.9289 19.0448L33.5858 24.7017L27.9289 30.3585C27.5384 30.749 27.5384 31.3822 27.9289 31.7727C28.3195 32.1633 28.9526 32.1633 29.3431 31.7727L35.7071 25.4088ZM13 25.7017L35 25.7017V23.7017L13 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            responsive: [
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 2
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1
                    }
                }
            ]
        });
    }
    // js-our-latest-blog-slider End here

    // Accordian js Start here
    $(function () {
        $('.js-accordian-title').click(function (j) {

            let dropDown = $(this).closest('.cus-accordian__card').find('.cus-accordian__panel');
            $(this).closest('.cus-accordian').find('.cus-accordian__panel').not(dropDown).slideUp();

            if ($(this).hasClass('active')) {
                $(this).removeClass('active');
                $(this).parents('.cus-accordian__card').removeClass('active');
            } else {
                $(this).closest('.cus-accordian').find('.cus-accordian__title.active').removeClass('active');
                $(this).closest('.cus-accordian').find('.cus-accordian__card.active').removeClass('active');
                $(this).parents('.cus-accordian__card').addClass('active');
                $(this).addClass('active');
            }

            dropDown.stop(false, true).slideToggle();
            j.preventDefault();
        });
    });
    // Accordian js End here

    // product slider js start here 
    // end Trusted By Dog Parents Everywhere
    if ($('.js-eq-slide-for').length > 0) {
        $('.js-eq-slide-for').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: false,
            arrows: true,
            infinite: false,
            adaptiveHeight: true,
            asNavFor: '.js-eq-slide-now',
            prevArrow: '<button class="slick-prev slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#676767"><path d="M0 0h24v24H0z" fill="none"/><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>',
            nextArrow: '<button class="slick-next slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#676767"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>',
        });
        $('.js-eq-slide-now').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            asNavFor: '.js-eq-slide-for',
            dots: false,
            arrows: true,
            infinite: false,
            focusOnSelect: true,
            centerMode: false,
            prevArrow: '<button class="slick-prev slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#676767"><path d="M0 0h24v24H0z" fill="none"/><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>',
            nextArrow: '<button class="slick-next slick-arrow"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#676767"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></button>',
        });
        $('.js-eq-slide-for').on('beforeChange', function(event, slick, currentSlide, nextSlide) {
            
            const $nextSlideVideo = $(slick.$slides[nextSlide]).find('video').get(0);

            $(slick.$slides).find('video').each(function(){
                this.pause();
            });

            if ($nextSlideVideo) {
                $nextSlideVideo.play();
            }
        });
    }
    // product slider js END here 

    // product accordion js strat here 
    $(".js-eq-accordion-text-head").on("click", function () {
        if ($(this).parent().hasClass("active")) {
            $(this).parent().removeClass("active");
            $(this).parent().find('.js-eq-accordion-text-body').slideUp();
        } else {
            $(".js-eq-accordion-text").removeClass("active");
            $(this).parent().addClass("active");
            $(".js-eq-accordion-text-body").slideUp(500);
            $(this).parent().find('.js-eq-accordion-text-body')
                .slideDown(500);
        }
    });
    $('.js-eq-accordion-text').first().addClass('active');
    $('.js-eq-accordion-text').first().find('.js-eq-accordion-text-body').slideDown();
     // product accordion js END here 


    $(".js-eq-cart-icon").click(function() {
        $(".eq-side-cart").addClass("eq-cart-open");
        $("body").addClass("eq-cart-overlay scroll-hidden");
    });
    
    $(document).on("click", ".js-close-icon", function() {
        $(".eq-side-cart").removeClass("eq-cart-open");
        $("body").removeClass("eq-cart-overlay  scroll-hidden");
    });
    $(document).on("click", function(event){
        let $trigger = $(".eq-header__cart-icon, .eq-side-cart");
        if($trigger !== event.target && !$trigger.has(event.target).length){
            $("body").removeClass("eq-cart-overlay  scroll-hidden");
            $('body').removeClass('open__cart');
            $(".eq-side-cart").removeClass("eq-cart-open");
        }
    });

    // js-banner-carousel start here
    if ($('.js-banner-carousel').length > 0) {
        $('.js-banner-carousel').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            arrows: false,
            autoplay: true,
            autoplaySpeed: 3000
        });
    }
    // js-banner-carousel End here

      if ($('.js-eq-related-articles-slider').length > 0) {
        $('.js-eq-related-articles-slider').slick({
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: true,
            arrows: true,
            rows: 2,
            prevArrow: '<button type="button" class="prev-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" transform="matrix(-1 0 0 1 48 0.70166)" fill="#CED2DB"/><path d="M35 23.7017C35.5523 23.7017 36 24.1494 36 24.7017C36 25.2539 35.5523 25.7017 35 25.7017V23.7017ZM12.2929 25.4088C11.9024 25.0182 11.9024 24.3851 12.2929 23.9946L18.6569 17.6306C19.0474 17.2401 19.6805 17.2401 20.0711 17.6306C20.4616 18.0211 20.4616 18.6543 20.0711 19.0448L14.4142 24.7017L20.0711 30.3585C20.4616 30.749 20.4616 31.3822 20.0711 31.7727C19.6805 32.1633 19.0474 32.1633 18.6569 31.7727L12.2929 25.4088ZM35 25.7017L13 25.7017V23.7017L35 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            nextArrow: '<button type="button" class="next-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24.7017" r="24" fill="#CED2DB"/><path d="M13 23.7017C12.4477 23.7017 12 24.1494 12 24.7017C12 25.2539 12.4477 25.7017 13 25.7017V23.7017ZM35.7071 25.4088C36.0976 25.0182 36.0976 24.3851 35.7071 23.9946L29.3431 17.6306C28.9526 17.2401 28.3195 17.2401 27.9289 17.6306C27.5384 18.0211 27.5384 18.6543 27.9289 19.0448L33.5858 24.7017L27.9289 30.3585C27.5384 30.749 27.5384 31.3822 27.9289 31.7727C28.3195 32.1633 28.9526 32.1633 29.3431 31.7727L35.7071 25.4088ZM13 25.7017L35 25.7017V23.7017L13 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            responsive: [
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 1.5,
                        infinite: false
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1.2,
                        infinite: false
                    }
                }
            ]
        });
    }
    // js-eq-related-articles-slider End here

    // js-eq-you-may-also-slider start here
    if ($('.js-eq-you-may-also-slider').length > 0) {
        $('.js-eq-you-may-also-slider').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: true,
            arrows: true,
            prevArrow: '<button type="button" class="prev-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" transform="matrix(-1 0 0 1 48 0.70166)" fill="#CED2DB"/><path d="M35 23.7017C35.5523 23.7017 36 24.1494 36 24.7017C36 25.2539 35.5523 25.7017 35 25.7017V23.7017ZM12.2929 25.4088C11.9024 25.0182 11.9024 24.3851 12.2929 23.9946L18.6569 17.6306C19.0474 17.2401 19.6805 17.2401 20.0711 17.6306C20.4616 18.0211 20.4616 18.6543 20.0711 19.0448L14.4142 24.7017L20.0711 30.3585C20.4616 30.749 20.4616 31.3822 20.0711 31.7727C19.6805 32.1633 19.0474 32.1633 18.6569 31.7727L12.2929 25.4088ZM35 25.7017L13 25.7017V23.7017L35 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            nextArrow: '<button type="button" class="next-arrow"><svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24.7017" r="24" fill="#CED2DB"/><path d="M13 23.7017C12.4477 23.7017 12 24.1494 12 24.7017C12 25.2539 12.4477 25.7017 13 25.7017V23.7017ZM35.7071 25.4088C36.0976 25.0182 36.0976 24.3851 35.7071 23.9946L29.3431 17.6306C28.9526 17.2401 28.3195 17.2401 27.9289 17.6306C27.5384 18.0211 27.5384 18.6543 27.9289 19.0448L33.5858 24.7017L27.9289 30.3585C27.5384 30.749 27.5384 31.3822 27.9289 31.7727C28.3195 32.1633 28.9526 32.1633 29.3431 31.7727L35.7071 25.4088ZM13 25.7017L35 25.7017V23.7017L13 23.7017V25.7017Z" fill="#0B1E4C"/></svg></button>',
            responsive: [
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 1.5,
                        infinite: false
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1.2,
                        infinite: false
                    }
                }
            ]
        });
    }


    
    // US Import Info Checkbox - Disable checkout until checked
    // Use event delegation at document level to catch all clicks
    $(document).on('click', '.eq-side-cart__bottom-checkout a, .eq-cart__top-right-checkout a', function (e) {
        const $checkbox = $('#us_import_info');
        if ($checkbox.length > 0 && !$checkbox.is(':checked')) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            alert('Please confirm you understand the US import information before proceeding to checkout.');
            return false;
        }
    });
    
    // Update link styling when checkbox state changes
    $(document).on('change', '#us_import_info', function() {
        updateCheckoutLinkState();
    });
    
    // Function to update checkout link state
    function updateCheckoutLinkState() {
        const $checkbox = $('#us_import_info');
        const $links = $('.eq-side-cart__bottom-checkout a, .eq-cart__top-right-checkout a');
        
        if ($checkbox.length === 0) return;
        
        if ($checkbox.is(':checked')) {
            console.log('Checkbox checked - enabling checkout links');
            $links.removeClass('disabled').each(function() {
                if (!$(this).attr('href')) {
                    $(this).attr('href', '/checkout');
                }
            });
        } else {
            console.log('Checkbox unchecked - disabling checkout links');
            $links.addClass('disabled').removeAttr('href');
        }
    }
    
    // Force checkbox to be unchecked on page load and update links
    function resetUSImportCheckbox() {
        const $checkbox = $('#us_import_info');
        if ($checkbox.length > 0) {
            console.log('Resetting US import checkbox to unchecked');
            $checkbox.prop('checked', false);
            updateCheckoutLinkState();
        }
    }
    
    // Reset checkbox on page load
    resetUSImportCheckbox();
    
    // Reset when cart is updated/opened
    $(document).on('click', '.js-eq-cart-icon', function() {
        setTimeout(resetUSImportCheckbox, 100);
    });
    
    // Also reset after AJAX cart updates (if using Shopify AJAX cart)
    if (typeof Shopify !== 'undefined' && Shopify.onCartUpdate) {
        Shopify.onCartUpdate(resetUSImportCheckbox);
    }
    
    // Observe DOM for dynamically loaded cart elements
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length) {
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeType === 1) { // Element node
                        if ($(node).find('#us_import_info').length > 0 || $(node).is('#us_import_info')) {
                            console.log('US import checkbox detected in DOM');
                            resetUSImportCheckbox();
                        }
                    }
                });
            }
        });
    });
    
    // Start observing the document for changes
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
    
    
    
    
});

// product counter 
function increaseCount(a, b) {
    var input = b.previousElementSibling;
    var value = parseInt(input.value, 10);
    value = isNaN(value) ? 0 : value;
    value++;
    input.value = value;
}

function decreaseCount(a, b) {
    var input = b.nextElementSibling;
    var value = parseInt(input.value, 10);
    if (value > 0) {
        value = isNaN(value) ? 0 : value;
        value--;
        input.value = value;
    }
}