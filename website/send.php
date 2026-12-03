<?php
/**
 * send.php — Penerima pesan form kontak portfolio Yusuf Okan.
 *
 * Pesan disimpan ke data/messages.jsonl (satu baris JSON per pesan).
 * Folder data/ diproteksi .htaccess agar tidak bisa diakses dari browser.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

// Hanya menerima POST.
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Metode tidak diizinkan.']);
    exit;
}

session_start();
$sessionId = session_id();

function respond(int $status, bool $ok, string $message): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message]);
    exit;
}

function clean(string $value): string
{
    $value = str_replace(["\r", "\0"], '', $value);
    return trim($value);
}

// --- Honeypot: field "website" harus kosong (diisi bot) ---
if (!empty($_POST['website'])) {
    respond(400, false, 'Permintaan tidak valid.');
}

// --- Rate limit sederhana: 30 detik antar pesan per sesi ---
$lastSent = $_SESSION['last_contact_at'] ?? 0;
if (time() - (int) $lastSent < 30) {
    respond(429, false, 'Tunggu beberapa saat sebelum mengirim pesan lagi.');
}

$name    = clean((string) ($_POST['name'] ?? ''));
$email   = clean((string) ($_POST['email'] ?? ''));
$subject = clean((string) ($_POST['subject'] ?? ''));
$message = clean((string) ($_POST['message'] ?? ''));

$errors = [];

if (mb_strlen($name) < 2 || mb_strlen($name) > 80) {
    $errors[] = 'Nama harus 2–80 karakter.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 120) {
    $errors[] = 'Alamat email tidak valid.';
}
if (mb_strlen($subject) < 3 || mb_strlen($subject) > 120) {
    $errors[] = 'Subjek harus 3–120 karakter.';
}
if (mb_strlen($message) < 10 || mb_strlen($message) > 1000) {
    $errors[] = 'Pesan harus 10–1000 karakter.';
}

if ($errors) {
    respond(422, false, implode(' ', $errors));
}

// --- Simpan pesan ---
$dataDir = __DIR__ . '/data';
if (!is_dir($dataDir) && !mkdir($dataDir, 0775, true) && !is_dir($dataDir)) {
    respond(500, false, 'Server tidak dapat menyimpan pesan saat ini. Silakan hubungi via email.');
}

$record = [
    'id'        => bin2hex(random_bytes(8)),
    'created_at' => gmdate('c'),
    'name'      => $name,
    'email'     => $email,
    'subject'   => $subject,
    'message'   => $message,
    'ip'        => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
    'user_agent' => mb_substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 255),
    'session'   => substr($sessionId, 0, 16),
];

$line = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
$saved = $line !== false
    && file_put_contents($dataDir . '/messages.jsonl', $line . PHP_EOL, FILE_APPEND | LOCK_EX) !== false;

if (!$saved) {
    respond(500, false, 'Pesan gagal disimpan. Silakan kirim email langsung ke halo@yusufokan.dev.');
}

$_SESSION['last_contact_at'] = time();

// Notifikasi email opsional. Aktifkan bila server sudah dikonfigurasi untuk mail().
// @mail('halo@yusufokan.dev', 'Pesan portfolio: ' . $subject, $message, 'From: no-reply@yusufokan.dev');

respond(200, true, 'Pesan berhasil dikirim. Terima kasih!');
