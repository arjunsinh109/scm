<?php
require("../includes/config.php");

// Fetch the highest product ID (total products)
$sql = "SELECT MAX(pro_id) AS total_products FROM products";
$result = mysqli_query($con, $sql);
$row = mysqli_fetch_assoc($result);

echo $row['total_products'] ?? 0; // Output total product count
?>