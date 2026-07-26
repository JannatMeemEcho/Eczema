var Shopify = Shopify || {};
// ---------------------------------------------------------------------------
// Money format handler
// ---------------------------------------------------------------------------
Shopify.money_format = "${{amount}}";
Shopify.formatMoney = function(cents, format) {
    if (typeof cents == 'string') {
        cents = cents.replace('.', '');
    }
    var value = '';
    var placeholderRegex = /\{\{\s*(\w+)\s*\}\}/;
    var formatString = (format || this.money_format);

    function defaultOption(opt, def) {
        return (typeof opt == 'undefined' ? def : opt);
    }

    function formatWithDelimiters(number, precision, thousands, decimal) {
        precision = defaultOption(precision, 2);
        thousands = defaultOption(thousands, ',');
        decimal = defaultOption(decimal, '.');

        if (isNaN(number) || number == null) {
            return 0;
        }

        number = (number / 100.0).toFixed(precision);

        var parts = number.split('.'),
            dollars = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + thousands),
            cents = parts[1] ? (decimal + parts[1]) : '';

        return dollars + cents;
    }

    switch (formatString.match(placeholderRegex)[1]) {
        case 'amount':
            value = formatWithDelimiters(cents, 2);
            break;
        case 'amount_no_decimals':
            value = formatWithDelimiters(cents, 0);
            break;
        case 'amount_with_comma_separator':
            value = formatWithDelimiters(cents, 2, '.', ',');
            break;
        case 'amount_no_decimals_with_comma_separator':
            value = formatWithDelimiters(cents, 0, '.', ',');
            break;
    }

    return formatString.replace(placeholderRegex, value);
};

function updateCart() {
    $.ajax({
        url: '/cart?view=eq-cart-drawer',
        dataType: 'HTML',
        method: "GET",
        success: function(htmlData) {
            let html_markup = $(htmlData);
            let to_replace = $(htmlData).find('#cw-cart').html();
           
            $('#cw-cart').html(to_replace);
            let recLength = $('.js_cart_parent').length;
            if(recLength > 0){
              $('.eq-side-cart-product-recommended').show();      
            }else{
                $('.eq-side-cart-product-recommended').hide();
            }
            $.getJSON('/cart.js', function(cart) {
                if (cart.item_count > 0) {
                    $('#cw-cart').removeClass('eq-side-cart-empty');
                } else {
                    $('#cw-cart').addClass('eq-side-cart-empty');
                }
            });
        }
    });
}

function bundleAppDiscount() {
    setTimeout(function() { }, 2000);
        document.addEventListener('bundler:total_cart_values', function(e) {
            $('.js_subtotal strong').text(Shopify.formatMoney(e.detail.total_amount_original, $('body').attr('data-money-format')));
            $('.total--final strong').text(Shopify.formatMoney(e.detail.total_amount_discounted, $('body').attr('data-money-format')));
        });
   
}



// function updateCartPage() {
    
//     $.ajax({
//         url: '/cart',
//         dataType: 'HTML',
//         method: "GET",
//         success: function(htmlData) {
            
//             let html_markup = $(htmlData);
//             let to_replace = $(htmlData).find('#cw-cartpage').html();
//             console.log(emptyMsg)
//             $('#cw-cartpage').html(to_replace);
//            setTimeout(function() { }, 2000);
//             bundleAppDiscount();
//             $.getJSON('/cart.js', function(cart) {
//                 if (cart.item_count > 0) {
//                     $('.eq-cart').removeClass('eq-cart-page-empty');
//                     $('.js_recommentded').show();
                 
//                 } else {
//                     $('.eq-cart').addClass('eq-cart-page-empty');
//                     $('.js_recommentded').hide();
                  
//                 }

//             });
//         }
//     });
// }

function updateCartPage() {
    
    $.ajax({
        url: '/cart?view=eq-cart-page',
        dataType: 'HTML',
        method: "GET",
        success: function(htmlData) {
            
            let html_markup = $(htmlData);
            let to_replace = $(htmlData).find('#cw-cartpage').html();
            $('#cw-cartpage').html(to_replace);
          
            setTimeout(function() { }, 2000);
                document.addEventListener('bundler:total_cart_values', function(e) {
                    $('.js_subtotal strong').text(Shopify.formatMoney(e.detail.total_amount_original, $('body').attr('data-money-format')));
                    $('.total--final strong').text(Shopify.formatMoney(e.detail.total_amount_discounted, $('body').attr('data-money-format')));
                });
           
            
            $.getJSON('/cart.js', function(cart) {
                if (cart.item_count > 0) {
                    $('.eq-cart').removeClass('eq-cart-page-empty');
                    $('.js_recommentded').show();
                  
                 
                } else {
                    $('.eq-cart').addClass('eq-cart-page-empty');
                    $('.js_recommentded').hide();
                
                  
                }

            });
        }
    });
}

$(document).ready(function() {
    // Event listener for radio button changes
    document.addEventListener('bundler:total_cart_values', function(e) {
        console.log('Event details', e.detail);
        console.log("Discount Price" + e.detail.discount_amount);
        $('.js_subtotal strong').text(Shopify.formatMoney(e.detail.total_amount_original, $('body').attr('data-money-format')));
        $('.total--final strong').text(Shopify.formatMoney(e.detail.total_amount_discounted, $('body').attr('data-money-format')));
    });
    $(document).on('change', 'input[type="radio"]', function() {
        // Get the selected option value
        var selectedOption = $(this).data('value');
        console.log(selectedOption)
        // Find the parent .slide div
        var parentSlide = $(this).closest('.slide');

        // Find the select element within the parent slide
        var selectElement = parentSlide.find('select.actual-variants');

        // Loop through each option in the select element
        selectElement.find('option').each(function() {
            // Check if the option matches the selected option
            if ($(this).data('option1') === selectedOption || $(this).data('option2') === selectedOption || $(this).data('option3') === selectedOption) {
                // Update the select element to the matched option
                $(this).prop('selected', true);

                // Update the variant image
                var variantImage = $(this).data('image');
                console.log(variantImage)
                if (variantImage) {
                    parentSlide.find('.our-bestselling-products__box-img img').attr('src', variantImage);
                }
                // Trigger change event on the select element
                selectElement.change();

                // Break the loop once the match is found
                return false;
            }
        });
    });

    // Optional: Update the variant image when the select element changes
    $('select.actual-variants').change(function() {
        var selectedOption = $(this).find('option:selected');
        var variantImage = selectedOption.data('image');
        var parentSlide = $(this).closest('.slide');
        parentSlide.find('.our-bestselling-products__box-img img').attr('src', variantImage);
        var variantUrl = selectedOption.data('var-url');
         parentSlide.find('.our-bestselling-products__box').find('a').attr('href', variantUrl);
    });
    $('.shopify-currency-form select').on('change', function() {
        $(this).parents('form').submit();
    });
    $(document).on('change', `.js-cw-product-page-form [data-option-1], .js-cw-product-page-form [data-option-2],.js-cw-product-page-form [data-option-3]`, function(e) {
        e.preventDefault();

        let option1 = option2 = option3 = null;
        let option1val = option2val = option3val = null;
        if ($(`.js-cw-product-page-form [data-option-1]`).length > 0) {
            option1 = $(`.js-cw-product-page-form [data-option-1] :checked`).val();
            option1val = $(`.js-cw-product-page-form [data-option-1] :checked`).attr('data-value');

        }
        if ($(`.js-cw-product-page-form [data-option-2]`).length > 0) {
            option2 = $(`.js-cw-product-page-form [data-option-2] :checked`).val();
            option2val = $(`.js-cw-product-page-form [data-option-2] :checked`).attr('data-value');
        }

        if ($(`.js-cw-product-page-form [data-option-3]`).length > 0) {
            option3 = $(`.js-cw-product-page-form [data-option-3] :checked`).val();
            option3val = $(`.js-cw-product-page-form [data-option-3] :checked`).attr('data-value');
        }

        let variant_id = null;
        let current_selected_option = null;
        if (option2 == null & option3 == null) {

            current_selected_option = $(`.js-cw-product-page-form select.actual-variants option[data-option1='${option1}']`);
            variant_id = $(`.js-cw-product-page-form select.actual-variants option[data-option1='${option1}']`).val();
        }
        if (option2 != null & option3 == null) {

            current_selected_option = $(`.js-cw-product-page-form select.actual-variants option[data-option1='${option1}'][data-option2='${option2}']`);
            variant_id = $(`.js-cw-product-page-form select.actual-variants option[data-option1='${option1}'][data-option2='${option2}']`).val();
        }
        if (option2 != null & option3 != null) {

            current_selected_option = $(`.js-cw-product-page-form select.actual-variants option[data-option1='${option1}'][data-option2='${option2}'][data-option3='${option3}']`);
            variant_id = $(`.js-cw-product-page-form select.actual-variants option[data-option1='${option1}'][data-option2='${option2}'][data-option3='${option3}']`).val();
        }
        $('.js-cw-product-page-form .low_stock').hide();
        // let productQty = parseFloat($('.js-cw-product-page-form input[type="radio"]:checked').attr('data-product-qty'));
        
        let productQty = parseFloat($(current_selected_option).attr('data-avil-qty'));
        let lowStockQty = parseFloat($('.js-cw-product-page-form input[type="radio"]:checked').attr('data-low-stock'));
        

        let price = $(current_selected_option).attr('data-price');
        let compare_at_price = $(current_selected_option).attr('data-compareat-price');
        let discount = $(current_selected_option).attr('data-discount');
        let sku = $(current_selected_option).attr('data-sku')
        let image_src = $(current_selected_option).attr('data-image');
        let save = $(current_selected_option).attr('data-save');
        let is_available = $(current_selected_option).attr('data-available');
        $(`.js-product-sku`).text(sku);
        let dataValue = $(`.js-cw-product-page-form [data-option-1] :checked`).attr('data-value');

        let dataValueColor = $(`.js-cw-product-page-form [data-option-2] :checked`).attr('data-value');

        //  $(`.js_data_val`).html(dataValue);
        //  $(`.js_data_val_color`).html(option2);

        $(`[data-variant-1]`).html(option1val)
        $(`[data-variant-2]`).html(option2val)
        // alert($(current_selected_option).val());
       // First, hide all low stock elements
        // Hide all low stock elements initially
        if (variant_id == null) {
            $(`.product_page_atc`).addClass('soldout');
            $(`.product_page_atc`).text("Unavailable");
            $(`.product_page_atc`).css("pointer-events", "none");
            $(`.product_page_atc`).css("opacity", "0.5");
        return true;
        }
     
     
 
        // Show the low stock element for the checked radio button
        if(productQty <= lowStockQty){
        $('.js-cw-product-page-form input[type="radio"]:checked').each(function() {
            if (is_available == 'true') {
            $(this).siblings('.low_stock').show();
            //$(this).siblings('.outof_stock').hide();
            }else{
                //$(this).siblings('.outof_stock').show();
                $(this).siblings('.low_stock').hide();
            }
            
        });
        }

       
        $(`.js-cw-product-page-form select.actual-variants`).val(variant_id).trigger('change');
        $(`.js-cw-product-page-form .js-compare-price`).text(compare_at_price);
        $(`.js-price span`).html(price);
        $(`.js_sticky_price`).html(price);
        $(`.js_sticky_price`).html(price);
        if (compare_at_price) {
            $(`.js-compare-price`).html(compare_at_price);
            $(`.js_sticky_comprice`).html(compare_at_price);
            $(`.js-compare-price`).show();
            $(`.js_sticky_comprice`).show();
        } else {
            $(`.js-compare-price`).hide();
            $(`.js_sticky_comprice`).hide();
        }
        $(`.js-cw-product-page-form .js_discount`).text('Save ' + discount + '%');

        if (is_available == 'true') {
            $(`.product_page_atc`).removeClass('soldout');
            $(`.product_page_atc`).html(`Add to Cart  <svg width="18" height="21" viewBox="0 0 18 21" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M2.58366 6.74992C2.45709 6.74992 2.35449 6.85253 2.35449 6.97909V18.8958C2.35449 19.0223 2.45709 19.1249 2.58366 19.1249H15.417C15.5436 19.1249 15.6462 19.0223 15.6462 18.8958V6.97909C15.6462 6.85253 15.5436 6.74992 15.417 6.74992H2.58366ZM0.979492 6.97909C0.979492 6.09313 1.6977 5.37492 2.58366 5.37492H15.417C16.3029 5.37492 17.0212 6.09313 17.0212 6.97909V18.8958C17.0212 19.7817 16.3029 20.4999 15.417 20.4999H2.58366C1.6977 20.4999 0.979492 19.7817 0.979492 18.8958V6.97909Z"
                                    fill="white" />
                                <path
                                    d="M9.00033 2.16635C7.60809 2.16635 6.47949 3.29497 6.47949 4.68718V7.89552C6.47949 8.27521 6.17168 8.58302 5.79199 8.58302C5.4123 8.58302 5.10449 8.27521 5.10449 7.89552V4.68718C5.10449 2.53558 6.84872 0.791351 9.00033 0.791351C11.1519 0.791351 12.8962 2.53558 12.8962 4.68718V7.89552C12.8962 8.27521 12.5883 8.58302 12.2087 8.58302C11.829 8.58302 11.5212 8.27521 11.5212 7.89552V4.68718C11.5212 3.29497 10.3926 2.16635 9.00033 2.16635Z"
                                    fill="white" />
                            </svg>`);
            $(`.product_page_atc`).css('pointer-events', 'all');
            $(`.product_page_atc`).css('opacity', '1');
            $(`.js-instock`).show();
            $(`.js-outstock`).hide();
        } else {
            $(`.product_page_atc`).addClass('soldout');
            $(`.product_page_atc`).text("Soldout");
            $(`.product_page_atc`).css('pointer-events', 'none');
            $(`.product_page_atc`).css('opacity', '0.5');
            $(`.js-instock`).hide();
            $(`.js-outstock`).show();
        }
        let current_position = null;
        cw.variants.forEach((em, ix) => {
            /*if (em.id == variant_id && em.featured_image != null) {
                current_position = em.featured_image.position - 1;
                $('.js-eq-slide-for').slick('slickGoTo', current_position);
            }*/
        });
        var newurl =
        window.location.protocol +
        '//' +
        window.location.host +
        window.location.pathname +
        '?variant=' +
        variant_id;
     window.history.replaceState({
        path: newurl
     }, '', newurl);
    });
   
    $(`.size_radio`).trigger('change');
    
});

$(document).on(`click`, `.product_page_atc`, function(e) {
    e.preventDefault();
    let items = Array();
    let form_data_array = $(`.js-cw-product-page-form`).serializeArray();
    let item = {};
    form_data_array.forEach((em, ix) => {
        item[em.name] = em.value;
    });
    items.push(item);

    $.ajax({
        url: "/cart/add.js",
        data: {
            items: items
        },
        method: "POST",
        dataType: "JSON",
        success: function(data) {
            // window.location = '/cart';
            updateCart();
            $(".eq-side-cart").addClass("eq-cart-open");
            $("body").addClass("eq-cart-overlay  scroll-hidden");
        },
        error: function(data) {
            window.alert(data.responseJSON.description);
        }
    });
});

$(document).on('click', '.js_drawer_plus', function(e) {
    e.preventDefault();
    let parent = $(e.target).parents('.js_par_qty').eq(0);
    let current_qty = $(this).attr('data-quantity');
    let updated_qty = parseInt(current_qty) + 1;
    let current_item = {};
    let key = $(parent).attr('data-key');

    current_item[key] = updated_qty;
    $.ajax({
        url: "/cart/update.js",
        data: {
            'updates': current_item
        },
        method: "POST",
        dataType: "JSON",
        success: function(data) {
            updateCart();
        },
        error: function(error) {
            console.log(error)
        }
    });
});

$(document).on('click', '.js_drawer_minus', function(e) {
    e.preventDefault();
    let parent = $(e.target).parents('.js_par_qty').eq(0);
    let current_qty = $(this).attr('data-quantity');
    let updated_qty = parseInt(current_qty) - 1;
    let current_item = {};
    let key = $(parent).attr('data-key');
    current_item[key] = updated_qty;
    $.ajax({
        url: "/cart/update.js",
        data: {
            'updates': current_item
        },
        method: "POST",
        dataType: "JSON",
        success: function(data) {
            updateCart();
        },
        error: function(error) {
            console.log(error)
        }
    });
});

$(document).on('click', '.js_cart-page_plus', function(e) {
    e.preventDefault();
    let parent = $(e.target).parents('.js_par_qty').eq(0);
    let current_qty = $(this).attr('data-quantity');
    let updated_qty = parseInt(current_qty) + 1;
    let current_item = {};
    let key = $(parent).attr('data-key');
    setTimeout(function() { }, 2000);
    current_item[key] = updated_qty;
    
    $.ajax({
        url: "/cart/update.js",
        data: {
            'updates': current_item
        },
        method: "POST",
        dataType: "JSON",
        success: function(data) {
            updateCartPage();
            let recLength = $('.js_cart_parent').length;
            if(recLength > 0){
              $('#cart-bottom-upsell-cart').show();      
            }else{
                $('#cart-bottom-upsell-cart').hide();
            }
        },
        error: function(error) {
            console.log(error)
        }
    });
});

$(document).on('click', '.js_cart-page_minus', function(e) {
    e.preventDefault();
    let parent = $(e.target).parents('.js_par_qty').eq(0);
    let current_qty = $(this).attr('data-quantity');
    let updated_qty = parseInt(current_qty) - 1;
    let current_item = {};
    let key = $(parent).attr('data-key');
    current_item[key] = updated_qty;
    
    $.ajax({
        url: "/cart/update.js",
        data: {
            'updates': current_item
        },
        method: "POST",
        dataType: "JSON",
        success: function(data) {
            updateCartPage();
           
        },
        error: function(error) {
            console.log(error)
        }
    });
});


$(document).on("change", ".js_cart_parent .variant_select", function(e) {
    let option1 = option2 = option3 = null;
    let parent = $(e.target).closest('.js_cart_parent');
    if (parent.find('[data-option-1]').length > 0) {
        option1 = parent.find('[data-option-1] option:selected').val();

    }
    if (parent.find('[data-option-2]').length > 0) {
        option2 = parent.find('[data-option-2] option:selected').val();
    }
    if (parent.find('[data-option-3]').length > 0) {
        option3 = parent.find('[data-option-3] option:selected').val();
    }

    let variant_id = null;
    let current_selected_option = null;
    if (option2 == null & option3 == null) {
        current_selected_option = $(parent.find(`select.actual-variantss option[data-option1='${option1}']`));
        variant_id = $(parent.find(`select.actual-variantss option[data-option1='${option1}']`)).val();

    }


    if (option2 != null & option3 == null) {
        current_selected_option = $(parent.find(`select.actual-variantss option[data-option1='${option1}'][data-option2='${option2}']`));
        variant_id = $(parent.find(`.actual-variantss option[data-option1='${option1}'][data-option2='${option2}']`)).val();
    }
    if (option2 != null & option3 != null) {

        current_selected_option = $(parent.find(`select.actual-variantss option[data-option1='${option1}'][data-option2='${option2}'][data-option3='${option3}']`));
        variant_id = $(parent.find(`select.actual-variantss option[data-option1='${option1}'][data-option2='${option2}'][data-option3='${option3}']`)).val();
    }
    if (variant_id == null) {
        $(parent.find(`.eq-drawer-upsell`)).addClass('soldout');
        $(parent.find(`.eq-drawer-upsell`)).css("pointer-events", "none");
        $(parent.find(`.eq-drawer-upsell`)).css("opacity", "0.5");
        return true;
    }
    let price = $(current_selected_option).attr('data-price');
    let imagePath = $(current_selected_option).attr('data-image');
    let comPrice = $(current_selected_option).attr('data-compareat-price');
    console.log(imagePath)
    let is_available = $(current_selected_option).attr('data-available');
    let savePrice = $(current_selected_option).attr('data-save');

    $(parent.find(`.js_comparePrice`)).html(comPrice);
    $(parent.find(`.js_cart_price span`)).html(price);
    $(parent.find(`.js_variant_img`)).attr('src', imagePath);
    if (savePrice != '') {
        $(parent.find(`.cart-price-saving-label`)).html(savePrice + ' OFF!');
        $(parent.find(`.cart-price-saving-label`)).show();
    } else {
        $(parent.find(`.cart-price-saving-label`)).hide();
    }
    $(parent.find(`select.actual-variantss`)).val(variant_id).trigger('change');
    if (is_available == 'true') {
        //$(parent.find(`.eq-drawer-upsell`)).text('Add to cart now');
        $(parent.find(`.eq-drawer-upsell`)).css('pointer-events', 'all');
        $(parent.find(`.eq-drawer-upsell`)).css('opacity', '1');
    } else {
        //$(parent.find(`.eq-drawer-upsell`)).text('sold out');
        $(parent.find(`.eq-drawer-upsell`)).css('pointer-events', 'none');
        $(parent.find(`.eq-drawer-upsell`)).css('opacity', '0.5');
    }

});

$(document).on('click', '.js_cart_parent .eq-drawer-upsell', function(e) {
    e.preventDefault();
    let parent = $(e.target).closest('.js_cart_parent');
    let varId = parent.find("select.actual-variantss option:selected").val();
    let upsellQty = parent.find(".upsellqty").val();


    $.ajax({
        url: "/cart/add.js",
        data: {
            id: varId,
            quantity: upsellQty
        },
        method: "POST",
        dataType: "JSON",
        success: function(data) {
            updateCart();
        },
        error: function(data) {
            window.alert(data.responseJSON.description);
        }
    });
});
$(document).on('click', '.js_cart_parent .eq-cart-upsell', function(e) {
    e.preventDefault();
    let parent = $(e.target).closest('.js_cart_parent');
    let varId = parent.find("select.actual-variantss option:selected").val();
    let upsellQty = parent.find(".upsellqty").val();


    $.ajax({
        url: "/cart/add.js",
        data: {
            id: varId,
            quantity: upsellQty
        },
        method: "POST",
        dataType: "JSON",
        success: function(data) {
            updateCartPage();
            $.ajax({
                url: '/cart',
                dataType: 'HTML',
                method: "GET",
                success: function(htmlData) {
                    let html_markup = $(htmlData);
                    let to_replace = $(htmlData).find('#cart-bottom-upsell-cart').html();
                    $('#cart-bottom-upsell-cart').html(to_replace);
                    let recLength = $('.js_cart_parent').length;
                    if(recLength > 0){
                    $('#cart-bottom-upsell-cart').show();      
                    }else{
                        $('#cart-bottom-upsell-cart').hide();
                    }
                }
            });

        },
        error: function(data) {
            window.alert(data.responseJSON.description);
        }
    });

});

jQuery('.scrollTo').click(function(e) {
    var jump = jQuery(this).attr('href');
    var new_position = jQuery(jump).offset();
    var scroll = 0;
    jQuery('html, body').stop().animate({
        scrollTop: new_position.top + scroll
    }, 800, function() {
        var new_position = jQuery(jump).offset();
        jQuery('html, body').stop().animate({
            scrollTop: new_position.top + scroll
        }, 800);
    });
    e.preventDefault();
});

$(document).on('click', '.js_checkout', function(e) {
    window.location = "/checkout";
   });

   $(document).ready(function() {
  $('.js_show--articles').on('click', function(e) {
    e.preventDefault(); 
     $(".blog--content").slice(0, 9).show();
    $('.blog-tag-category').hide();
    $('.eq-related-specific-blog').hide();
    $('.eq-latest-articles').hide();
    $('html, body').animate({ scrollTop: 0 }, 'slow');
    $('.blog-tag-category-article--list').show();
    // Your custom logic here
    console.log('Latest Blogs button clicked!');
    
    // Example: scroll to blog section
    $('html, body').animate({
      scrollTop: $('#blog-section').offset().top
    }, 600);
  });

 $('.js_page--articles').on('click', function(e) {
    e.preventDefault(); 
   var redirectURL = $(this).attr('data-blog-url');
    window.location = redirectURL + '&show-article';
    
    // $(".blog--content").slice(0, 9).show();
    // $('.blog-tag-category').hide();
    // $('.eq-related-specific-blog').hide();
    // $('.eq-latest-articles').hide();
    // $('.blog-tag-category-article--list').show();
    // // Your custom logic here
    // console.log('Latest Blogs button clicked!');
     
   
  });

  $(".blog--content").slice(0, 9).show();
  if($('.blog--content').length > 9){
    $("#loadMore").show();
  }else{
    $("#loadMore").hide();
  }
 $(document).on('click', '#loadMore', function(e) { 
    e.preventDefault();
    $(".blog--content:hidden").slice(0, 9).slideDown();
    if($(".blog--content:hidden").length == 0) {
      $("#loadMore").text("No Content").addClass("noContent");
    }
  });
  $('.js_blog-landing-article--list').on('click', function(e) {
    e.preventDefault(); 
     $(".blog--content").slice(0, 9).show();
     $(".eq-blog-home-heading").hide();
    $('.eq-blog-home-articles').hide();
    $('.eq-blog-home-articles-category').hide();
    $('.eq-feature-blog').hide();
    $('.eq-allergies').hide();
    $('.eq-blog-home-articles-category').hide();
    $('.eq-latest-articles').hide();
    $('.eq-related-specific-blog').hide();
    
    $('html, body').animate({ scrollTop: 0 }, 'slow');
    $('.blog-tag-category-article--list').show();
    // Your custom logic here
    console.log('Latest Blogs button clicked!');
    
    // Example: scroll to blog section
    $('html, body').animate({
      scrollTop: $('#blog-section').offset().top
    }, 600);
  });
});
