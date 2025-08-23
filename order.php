<?php
// Receive order data
$data = json_decode(file_get_contents('php://input'), true);
if (isset($data['cart'])) {
    $cart = $data['cart'];
    $orders = [];
    $file = 'orders.json';
    if (file_exists($file)) {
        $orders = json_decode(file_get_contents($file), true);
    }
    $orders[] = [
        'date' => date('Y-m-d H:i:s'),
        'cart' => $cart
    ];
    file_put_contents($file, json_encode($orders, JSON_PRETTY_PRINT));
    echo "Thank you for your order! Your cakes will be delivered soon.";
} else {
    echo "No order data received.";
}
?>