<?php
<!-- filepath: c:\Users\dell\Downloads\project\admin.php -->
// Simple password protection
session_start();
$admin_password = 'admin123'; // Change this!

if (isset($_POST['password'])) {
    if ($_POST['password'] === $admin_password) {
        $_SESSION['admin'] = true;
    } else {
        $error = "Incorrect password!";
    }
}

if (!isset($_SESSION['admin'])) {
?>
<!DOCTYPE html>
<html>
<head>
    <title>Admin Login - Cake Shop</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <section style="max-width:400px;margin:80px auto;text-align:center;">
        <h2>Admin Login</h2>
        <?php if (isset($error)) echo "<p style='color:red;'>$error</p>"; ?>
        <form method="post">
            <input type="password" name="password" placeholder="Enter admin password" required>
            <button type="submit">Login</button>
        </form>
    </section>
</body>
</html>
<?php
    exit;
}

// Show orders
$file = 'orders.json';
$orders = [];
if (file_exists($file)) {
    $orders = json_decode(file_get_contents($file), true);
}
?>
<!-- HTML table to display $orders -->
<!DOCTYPE html>
<html>
<head>
    <title>Admin Panel - Cake Shop</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .order-table { width: 100%; border-collapse: collapse; margin: 30px 0; }
        .order-table th, .order-table td { border: 1px solid #ffb6b9; padding: 10px; text-align: left; }
        .order-table th { background: #ffb6b9; color: #fff; }
        .order-table tr:nth-child(even) { background: #fff0f5; }
    </style>
</head>
<body>
    <section style="max-width:900px;margin:40px auto;">
        <h2>Admin Panel - Orders</h2>
        <?php if (empty($orders)): ?>
            <p>No orders yet.</p>
        <?php else: ?>
            <table class="order-table">
                <tr>
                    <th>Date</th>
                    <th>Order Details</th>
                </tr>
                <?php foreach ($orders as $order): ?>
                <tr>
                    <td><?php echo htmlspecialchars($order['date']); ?></td>
                    <td>
                        <?php foreach ($order['cart'] as $item): ?>
                            <div>
                                <strong><?php echo htmlspecialchars($item['name']); ?></strong>
                                - $<?php echo htmlspecialchars($item['price']); ?>
                                <?php if (isset($item['custom'])): ?>
                                    <br>
                                    <em>
                                        Custom: <?php echo htmlspecialchars(implode(', ', $item['custom'])); ?>
                                    </em>
                                <?php endif; ?>
                            </div>
                            <hr>
                        <?php endforeach; ?>
                    </td>
                </tr>
                <?php endforeach; ?>
            </table>
        <?php endif; ?>
        <form method="post" action="logout.php">
            <button type="submit" style="background:#6a0572;color:#fff;padding:8px 24px;border-radius:8px;border:none;">Logout</button>
        </form>
    </section>
</body>
</html>