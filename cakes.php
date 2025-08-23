<?php
<?php
// Example cake data
$cakes = [
    [
        "name" => "Chocolate Cake",
        "description" => "Rich and creamy chocolate cake.",
        "price" => 20,
        "image" => "https://tse1.mm.bing.net/th/id/OIP.huOdn1OsDwfnXZ_3HACf_gHaF-?pid=Api&P=0&h=220"
    ],
    [
        "name" => "Vanilla Cake",
        "description" => "Classic vanilla flavor with a soft texture.",
        "price" => 18,
        "image" => "https://www.amazingcakeideas.com/wp-content/uploads/2015/11/Beautiful-Wedding-Cake.jpg"
    ],
    // Add more cakes as needed
];
header('Content-Type: application/json');
echo json_encode($cakes);
?>