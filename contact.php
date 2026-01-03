<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Adjust paths if your PHPMailer folder is in a different location
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// Read JSON POST data from React
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "Invalid data"]);
    exit;
}

// Sanitize input
$name = htmlspecialchars($data['name']);
$email = htmlspecialchars($data['email']);
$message = htmlspecialchars($data['message']);

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["success" => false, "message" => "Invalid email address"]);
    exit;
}

// Create PHPMailer instance
$mail = new PHPMailer(true);

try {
    // SMTP Settings
$mail->isSMTP();
$mail->Host       = 'mail.zenithhomecareltd.co.uk:587';
$mail->SMTPAuth   = true;
$mail->Username   = 'info@zenithhomecareltd.co.uk';
$mail->Password   = 'Tentacleszenith#123';  
$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
$mail->Port       = 587;

$mail->clearAllRecipients();
$mail->addAddress('marvelousrhose@gmail.com');



    // Sender and recipient
    $mail->setFrom('info@zenithhomecareltd.co.uk', 'Zenith Homecare Website'); 
    $mail->addAddress('info@zenithhomecareltd.co.uk'); // recipient (your inbox)
    $mail->addReplyTo($email, $name); // user email for replies

    // Optional headers to improve deliverability
    $mail->addCustomHeader('X-Mailer', 'PHP/' . phpversion());

    // Email content (HTML)
    $mail->isHTML(true);
    $mail->Subject = "New Contact Message from $name";
    $mail->Body = "
    <html>
    <head><title>New Contact Message</title></head>
    <body>
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> $name</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Message:</strong><br>" . nl2br($message) . "</p>
    </body>
    </html>
    ";

    // Plain text fallback
    $mail->AltBody = "New Contact Message\n\nName: $name\nEmail: $email\nMessage:\n$message";

    // Send email
    $mail->send();

    echo json_encode(["success" => true, "message" => "Message sent successfully!"]);

} catch (Exception $e) {
    $errorMessage = "Mailer Error: {$mail->ErrorInfo} | Exception: {$e->getMessage()}";

    // Log errors for debugging
    file_put_contents(__DIR__ . "/mail_log.txt", date('Y-m-d H:i:s') . " - " . $errorMessage . "\n", FILE_APPEND);

    echo json_encode([
        "success" => false,
        "message" => "Mailer Error: {$mail->ErrorInfo}",
        "error"   => $e->getMessage()
    ]);
}
