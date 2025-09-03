var quantityArray = [0];
var count_products = 0;
$(document).ready(function () {
  $.post("count_products.php", function (data) {
    count_products = data;
    for (i = 1; i <= count_products; i++) {
      quantityArray[i] = 0;
    }
  });
});
$(".quantity").keyup(function () {
  var total_price = 0;
  var current_id = $(this).attr("id");
  var quantity = $("#" + current_id).val();
  console.log("Product ID:", current_id, "Quantity:", quantity);

  if ($.trim(quantity).length == 0) {
    quantityArray[current_id] = 0;
    $("#totalPrice" + current_id).html("");
  } else {
    if (quantity.match(/^\d+(?:\.\d+)?$/)) {
      $.ajax({
        type: "POST",
        async: false,
        url: "php/calTotal.php",
        data: "quantity=" + quantity + "&current_id=" + current_id,
        success: function (data) {
          console.log("Total Price for Product ID", current_id, ":", data);
          $("#totalPrice" + current_id).html(data);
          quantityArray[current_id] = parseFloat(data);
        },
      });
    } else {
      $("#totalPrice" + current_id).html("Invalid Quantity");
    }
  }

  for (i = 1; i <= count_products; i++) {
    total_price = parseFloat(total_price + quantityArray[i]);
  }
  console.log("Final Total Price Calculated:", total_price.toFixed(2));
  $("#txtFinalAmount").val(total_price.toFixed(2));
});

$("#btnSubmit").click(function () {
  console.log("Final Total Price:", $("#txtFinalAmount").val());
});
