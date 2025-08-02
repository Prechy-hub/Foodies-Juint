$(function () {
    // Main Menu Scroll Effect
    $(window).scroll(function () {
        $("nav").toggleClass("site-top-nav", $(this).scrollTop() >= 50);
        $("#back-to-top").fadeToggle($(this).scrollTop() >= 50);
    });

    // Show Cart on Hover & Keep it Open
    $("#shopping-cart").hover(
        function () {
            $("#cart-content").stop(true, true).fadeIn(300);
        }
    );

    // Keep Cart Open When Hovering on It
    $("#cart-content").hover(
        function () {
            $(this).stop(true, true).fadeIn(300);
        },
        function () {
            $(this).stop(true, true).fadeOut(300); // Closes only when mouse leaves
        }
    );

    // Close Cart Only When Clicking the Close Button
    $("#close-cart").on("click", function () {
        $("#cart-content").fadeOut(300);
    });

    // Back-To-Top Button Scroll
    $("#back-to-top").click(function (event) {
        event.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, 1000);
    });

    // Delete Cart Item & Update Cart
    $(document).on("click", ".btn-delete", function (event) {
        event.preventDefault();
        
        let row = $(this).closest("tr");
        row.fadeOut(300, function () {
            row.remove();
            updateCart();
        });
    });

    // Update Total Price & Order Count
    function updateCart() {
        let total = 0;
        let orderCount = 0;

        $("#cart-content tr:has(td)").each(function () {
            let priceText = $(this).find("td:nth-child(5)").text().trim();
            let rowTotal = parseFloat(priceText.replace(/[^\d.]/g, "")); // Extract numbers only
            if (!isNaN(rowTotal)) {
                total += rowTotal;
                orderCount++;
            }
        });

        $("#total-price").text("₦" + total.toLocaleString("en-NG")); // Properly formatted price
        $("#order-count").text(orderCount);

        // Show empty cart message if no items
        if (orderCount === 0) {
            $("#cart-content").html('<tr><td colspan="5" class="text-center">Your cart is empty. Start shopping!</td></tr>');
        }
    }

    // Initial Cart Update
    updateCart();
});
