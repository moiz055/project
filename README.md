# Cake Shop

A lightweight PHP + JavaScript cake shop demo. Visitors can browse the cake catalog, design a custom cake, add items to a cart, place a demo order stored in `orders.json`, and view submitted orders from a password-protected admin page.

> **Demo project:** orders are saved to a local JSON file. There is no payment gateway, delivery integration or customer account system.

## Features

- Cake catalog loaded from `cakes.php` and rendered with JavaScript.
- Custom cake builder (flavor, size, shape, color and message) with a live preview and price based on size.
- Shopping cart stored in `localStorage`, with item removal and a running total.
- Demo checkout that posts the cart to `order.php`, appends the order to `orders.json`, and clears the cart.
- Admin page (`admin.php`) that lists saved orders and supports logout.

## Tech stack

- PHP 8+ (sessions and JSON file storage)
- Vanilla JavaScript, HTML5 and CSS3
- Google Fonts (Pacifico, Poppins)

## Getting started

1. Make sure PHP is installed (for example, XAMPP, WAMP, Laragon or the PHP CLI).
2. From this folder, start the built-in server:

   ```bash
   php -S localhost:8000
   ```

   Or place the folder inside your web server's document root (such as `htdocs`).
3. Open `http://localhost:8000/` in your browser.
4. Open `http://localhost:8000/admin.php` to view orders.

The web server user must be able to write to `orders.json` for checkout to work.

## Admin access

The demo admin password is set in `admin.php` (`$admin_password = 'admin123';`). Change it before deploying or sharing the project publicly.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Storefront page: hero, cake list, custom cake form, reviews and cart |
| `styles.css` | Styling and responsive layout |
| `script.js` | Catalog loading, custom cake preview, cart and checkout logic |
| `cakes.php` | Returns the sample cake catalog as JSON |
| `custom_cake.php` | Accepts custom cake form posts and returns a confirmation message |
| `order.php` | Saves submitted cart data to `orders.json` |
| `orders.json` | Local order storage (starts as an empty array) |
| `admin.php` | Admin login and order table |
| `logout.php` | Ends the admin session |

## Notes and limitations

- Product images are external image URLs and may change or stop loading over time.
- Prices and reviews are sample content for demonstration only.
- Input handling is intentionally simple for a learning project; add validation and authentication before any real deployment.
