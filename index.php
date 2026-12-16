<?php
$initialRoom = $initialRoom ?? '';
$assetPrefix = $initialRoom === 'development' ? '../' : './';
require __DIR__ . '/shared/rooms.php';
?>
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Michael Glass | Portfolio</title><link rel="stylesheet" href="<?= $assetPrefix ?>styles.css"><script defer src="<?= $assetPrefix ?>script.js"></script><?php if ($initialRoom === "development"): ?><link rel="stylesheet" href="development.css"><?php else: ?><link rel="stylesheet" href="development/development.css"><?php endif; ?></head>
<body data-initial-room="<?= $initialRoom ?>" data-root="<?= $assetPrefix ?>"><?php require __DIR__ . '/shared/templates/header.php'; ?>
<?php require __DIR__ . '/shared/templates/gateway.php'; ?>
<?php require __DIR__ . '/shared/templates/footer.php'; ?></body></html>
