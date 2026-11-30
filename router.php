<?php
// Local preview of dist/ at the live addresses. Mirrors dist/.htaccess, which
// is what the real server uses. Run: php -S localhost:8000 router.php
$dist = __DIR__ . '/dist';
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/');
$types = ['html' => 'text/html; charset=utf-8', 'css' => 'text/css', 'js' => 'text/javascript',
    'xml' => 'application/xml', 'txt' => 'text/plain', 'svg' => 'image/svg+xml', 'png' => 'image/png',
    'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'webp' => 'image/webp'];

$file = null;
if ($path === '/') {
    $file = "$dist/index.html";
} elseif ($path === '/blogs/') {
    $file = "$dist/blog/blogs.html";
} elseif (preg_match('#^/blogs/page/([0-9]+)/$#', $path, $m)) {
    $file = "$dist/blog/blogs-$m[1].html";
} elseif (preg_match('#^/(contact|privacy-policy|terms-and-conditions)/$#', $path, $m)) {
    $file = "$dist/$m[1].html";
} elseif (preg_match('#^/([a-z0-9-]+)/$#', $path, $m) && !preg_match('#^blogs(-|$)#', $m[1])) {
    $file = is_file("$dist/services/$m[1].html") ? "$dist/services/$m[1].html" : "$dist/blog/$m[1].html";
} else {
    // Any other real file, but never one outside dist/
    $real = realpath($dist . $path);
    $root = realpath($dist) . DIRECTORY_SEPARATOR;
    $file = ($real && strncmp($real, $root, strlen($root)) === 0) ? $real : null;
}

$type = $file ? ($types[strtolower(pathinfo($file, PATHINFO_EXTENSION))] ?? null) : null;
if (!$type || !is_file($file)) {
    http_response_code(404);
    $file = "$dist/404.html";
    $type = $types['html'];
}
header("Content-Type: $type");
readfile($file);
