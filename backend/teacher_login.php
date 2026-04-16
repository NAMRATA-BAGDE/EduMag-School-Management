<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');
// Handle pre-flight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

// DB connection
$con = mysqli_connect('localhost', 'root', '', 'school_database');
if (!$con) {
    echo json_encode(["result" => "Database connection failed"]);
    exit();
}
// POST data (simple way)
$username = $_POST['username'];
$password = $_POST['password'];
// validation
if (!$username || !$password) {
    echo json_encode(["result" => "All fields required"]);
    exit();
}
// simple query (NO prepare)
$query = "SELECT * FROM teacher_info WHERE username='$username' AND password='$password'";

$result = mysqli_query($con, $query);

if ($result && mysqli_num_rows($result) > 0) {
    echo json_encode(["result" => "valid"]);
} else {
    echo json_encode(["result" => "invalid"]);
}

?>