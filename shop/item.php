<?php
const PREFIX = 'SD-';
// Snipcart asks here, before it takes a payment, for the price and stock of one product. No secrets, nothing stored.
function item_answer($list, $sku, $now) {
    $i = is_array($list) ? ($list['items'][$sku] ?? null) : null;
    if (!$i || $i[1] <= 0) return [404, ['error' => 'unknown product']];
    if ($now - ($list['at'] ?? 0) > 86400) return [503, ['error' => 'price list is out of date']];
    return [200, ['id' => PREFIX . $sku, 'price' => $i[1] / 100, 'stock' => max(0, $i[0]), 'allowOutOfStockPurchases' => false,
        'url' => '/shop/item.php?sku=' . rawurlencode($sku)]];
}

if (PHP_SAPI !== 'cli') {
    [$code, $body] = item_answer(json_decode((string)@file_get_contents(__DIR__ . '/stock.json'), true), (string)($_GET['sku'] ?? ''), time());
    http_response_code($code);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    ini_set('serialize_precision', '-1');
    echo json_encode($body);
}
