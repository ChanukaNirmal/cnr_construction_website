<?php

$root = dirname(__DIR__, 2);
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '');
if ($path === '/') {
    require $root . '/home.php';
    return true;
}

// Serve original app pages and assets, never repository metadata or SQL dumps.
$file = realpath($root . $path);
if ($file !== false && $file === $root . $path && is_file($file)) {
    if (preg_match('~^/[a-z_]+\.php$~D', $path) && !in_array($path, ['/connection.php', '/admin_session.php'], true)) {
        return false;
    }
    if (preg_match('~^/(css|image|js)/[^.][^/]*\.(css|js|jpe?g|png|gif|svg|webp|ico|avif)$~iD', $path)) {
        return false;
    }
}

http_response_code(404);
echo 'Not Found';
