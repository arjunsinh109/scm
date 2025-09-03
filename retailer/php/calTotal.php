<?php
if (isset($_POST['quantity']) && isset($_POST['current_id'])) {
	if (preg_match("/^[0-9.]*$/", $_POST['quantity'])) {
		$quantity = $_POST['quantity'];
		$current_id = (int) $_POST['current_id']; // Ensure $current_id is an integer

		require("../../includes/config.php");

		// SQL to fetch the product price
		$sql = "SELECT pro_price FROM products WHERE pro_id = $current_id";
		$result = mysqli_query($con, $sql);

		if ($result) {
			$row = mysqli_fetch_array($result);
			if ($row) {
				$total_price = $row["pro_price"] * $quantity;
				echo (float) $total_price; // Output total price
			} else {
				echo "Error: Product not found for ID $current_id.";
			}
		} else {
			echo "Error: SQL query failed. " . mysqli_error($con);
		}
	} else {
		echo "Invalid Quantity."; // Invalid quantity format
	}
} else {
	echo "Error: Missing required parameters."; // Parameters not passed
}
?>