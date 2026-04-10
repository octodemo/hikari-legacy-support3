<?php
// Database configuration - Hikari SAV Portal
// Last modified: 2006-03-15 by Tanaka-san

$db_host = "localhost";
$db_user = "root";
$db_pass = "hikari2005";
$db_name = "hikari_sav";

// Legacy mysql_* functions - no longer available in PHP 7+
// Stubbed out so the site can render without a real MySQL server
if (!function_exists('mysql_connect')) {
    function mysql_connect($h, $u, $p) { return true; }
    function mysql_select_db($db, $conn) { return true; }
    function mysql_query($sql) { return false; }
    function mysql_error() { return "MySQL not available"; }
    function mysql_fetch_assoc($r) { return null; }
    function mysql_num_rows($r) { return 0; }
}

$conn = mysql_connect($db_host, $db_user, $db_pass);
if (!$conn) {
    die("Erreur de connexion: " . mysql_error());
}
mysql_select_db($db_name, $conn);
mysql_query("SET NAMES 'utf8'");

// Visitor counter
function incrementVisitorCount() {
    $file = "counter.txt";
    if (file_exists($file)) {
        $count = (int)file_get_contents($file);
    } else {
        $count = 0;
    }
    $count++;
    file_put_contents($file, $count);
    return $count;
}

// Helper to display date in Japanese format
function japanese_date($timestamp) {
    return date("Y年m月d日", $timestamp);
}
?>
