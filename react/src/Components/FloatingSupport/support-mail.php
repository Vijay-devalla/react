<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Collect form data
    $name    = htmlspecialchars(trim($_POST["name"]));
    $email   = htmlspecialchars(trim($_POST["email"]));
    $mobile  = htmlspecialchars(trim($_POST["mobile"]));
    $message = htmlspecialchars(trim($_POST["message"]));

    // Your Gmail
    $to = "vijaydevalla047@gmail.com"; // 🔴 CHANGE THIS
    $subject = "New Support Request";

    $body = "
    New support request received:

    Name: $name
    Email: $email
    Mobile: $mobile

    Message:
    $message
    ";

    $headers = "From: Support Form <no-reply@yourdomain.com>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8";

    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false]);
    }
}