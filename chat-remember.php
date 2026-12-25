<?php
// Remembers a returning chat visitor. The server sets the cookie because Safari wipes script-made storage after about 7 days.
// POST token=<chat token> sets or renews it for 90 days; POST with an empty token removes it.
declare(strict_types=1);
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
$origin = strtolower($_SERVER['HTTP_ORIGIN'] ?? '');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit;
}
// Only our own pages may set it, so another site cannot plant a chat in someone's browser.
if ($host === '' || $origin !== 'https://' . $host || ($_SERVER['HTTP_X_CHAT_REMEMBER'] ?? '') !== '1') {
    http_response_code(403);
    exit;
}
$token = $_POST['token'] ?? '';
if (!is_string($token) || ($token !== '' && !preg_match('/\A[A-Za-z0-9._-]{16,512}\z/', $token))) {
    http_response_code(400);
    exit;
}
setcookie('ndw_token', $token, [
    'expires' => $token === '' ? 1 : time() + 90 * 86400,
    'path' => '/',
    'secure' => true,
    'httponly' => false, // the chat has to read it
    'samesite' => 'Lax',
]);
http_response_code(204);
