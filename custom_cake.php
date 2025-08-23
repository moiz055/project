<?php
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $flavor = $_POST['flavor'] ?? '';
    $size = $_POST['size'] ?? '';
    $message = $_POST['message'] ?? '';
    // Here you can save the order to a database or send an email
    echo "Custom cake order received! Flavor: $flavor, Size: $size, Message: $message";
} else {
    echo "Invalid request.";
}
?>