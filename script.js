$(document).ready(function() {
    var cartCount = 0;
    var deleteBtnHTML = " <span class='del'>Remove</span>";

    $('.add').on('click', function() {
        cartCount++;

        if (cartCount > 0) {
            $('#empty').hide();
        }

        var itemName = $(this).attr('name');
        var itemID = $(this).attr('id');
        var cartLink = "<li class='cartItem' name='" + itemID + "'>" + itemName + deleteBtnHTML + "</li>";

        $('#cart').append(cartLink);
        $(this).hide();
    });

    $('#cart').on('click', '.del', function() {
        var parentItem = $(this).parent();
        var originalBtnID = parentItem.attr('name');

        parentItem.remove();
        cartCount--;

        if (cartCount === 0) {
            $('#empty').show();
        }

        $('#' + originalBtnID).show();
    });

    $('.rating img').on('click', function() {
        $(this).siblings().attr('src', 'staroff.gif');
        $(this).closest('img').attr('src', 'staron.gif');
        $(this).prevAll().attr('src', 'staron.gif');
    });
});