<?php
require "TranslatorClient.php";

$text = $_POST["text"] ?? "";
$translation = "";
$error = "";

// The form was submitted: call the REST service
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    try {
        $client = new TranslatorClient("Test", "Pwd123#4");
        $translation = $client->translate($text);
    } catch (Exception $e) {
        $error = $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Darija Translator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="card">
    <h2>Darija Translator</h2>

    <form method="post">
        <textarea name="text" rows="5" placeholder="Type a text to translate" required><?= htmlspecialchars($text) ?></textarea>
        <button type="submit">Translate</button>
    </form>

    <?php if ($translation !== ""): ?>
        <div class="result" lang="ar" dir="rtl"><?= nl2br(htmlspecialchars($translation)) ?></div>
    <?php endif; ?>

    <?php if ($error !== ""): ?>
        <div class="error"><?= htmlspecialchars($error) ?></div>
    <?php endif; ?>
</div>
</body>
</html>
