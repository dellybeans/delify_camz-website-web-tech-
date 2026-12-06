<?php
// DELIFYCAMZ - Pass the Click PHP POST Handler (Week 10 Syllabus)
// Uses: $_POST, trim(), htmlspecialchars(), and if/else

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["sellerName"] ?? "");
    $email = trim($_POST["sellerEmail"] ?? "");
    $phone = trim($_POST["phone"] ?? "");
    $age = trim($_POST["age"] ?? "");
    $category = trim($_POST["cameraCategory"] ?? "");
    $idMethod = trim($_POST["idMethod"] ?? "Emirates ID");
    $ownsCamera = trim($_POST["ownsCamera"] ?? "No");
    $financialNeed = trim($_POST["financialNeed"] ?? "Yes");
    $referral = trim($_POST["referral"] ?? "");
    $reason = trim($_POST["cameraModel"] ?? "");

    if ($name === "" || $email === "" || $phone === "" || $age === "" || $reason === "") {
        echo "<h2>Error</h2><p>Please fill in all required application details.</p>";
        exit;
    }
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Pass the Click Application | DELIFYCAMZ</title>
    <link rel="stylesheet" href="style.css">
</head>
<body style="padding: 40px;">
    <div class="content-section" style="max-width: 650px;">
        <span class="badge">PASS THE CLICK VERIFICATION</span>
        <h2>Thank You, <?php echo htmlspecialchars($name, ENT_QUOTES, "UTF-8"); ?>!</h2>
        <p>Your application has been received (original ID will be verified securely in person; no ID copies stored):</p>
        <ul class="feature-list">
            <li><b>Application Type:</b> <?php echo htmlspecialchars($category, ENT_QUOTES, "UTF-8"); ?></li>
            <li><b>Contact:</b> <?php echo htmlspecialchars($phone, ENT_QUOTES, "UTF-8"); ?> | <?php echo htmlspecialchars($email, ENT_QUOTES, "UTF-8"); ?></li>
            <li><b>Age:</b> <?php echo htmlspecialchars($age, ENT_QUOTES, "UTF-8"); ?></li>
            <li><b>ID Verification Method:</b> <?php echo htmlspecialchars($idMethod, ENT_QUOTES, "UTF-8"); ?></li>
            <li><b>Currently Owns Camera:</b> <?php echo htmlspecialchars($ownsCamera, ENT_QUOTES, "UTF-8"); ?></li>
            <li><b>Financial Need:</b> <?php echo htmlspecialchars($financialNeed, ENT_QUOTES, "UTF-8"); ?></li>
            <li><b>Referral:</b> <?php echo $referral !== "" ? htmlspecialchars($referral, ENT_QUOTES, "UTF-8") : "None"; ?></li>
            <li><b>Reason / Story:</b> <?php echo htmlspecialchars($reason, ENT_QUOTES, "UTF-8"); ?></li>
        </ul>
        <a href="index.html" class="btn-unique">Back to DELIFYCAMZ <span class="arrow-circle">&rarr;</span></a>
    </div>
</body>
</html>
<?php
} else {
    header("Location: index.html");
    exit;
}
?>
