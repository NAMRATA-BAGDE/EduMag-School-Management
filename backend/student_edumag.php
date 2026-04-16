<?php 
// Headers for React (CORS)
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json'); 
// Agar pre-flight request (OPTIONS) aaye toh yahi ruk jaye
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}
// acess the post data
$username = $_POST["name"] ?? '';
$password = $_POST["password"] ?? '';

// Database Connection
$con = mysqli_connect('localhost', 'root', '', 'school_database');

if (!$con) {
    echo json_encode(["result" => "DB Connection Error"]);
    exit;
}

// Query
$query = "SELECT * FROM student_info WHERE name='$username' AND password='$password'";
$result = mysqli_query($con, $query);

if (mysqli_num_rows($result) > 0) {
    //if record is found 
    echo json_encode(["result" => "Valid"]);
} else {
    // if student record is not found
    echo json_encode(["result" => "Invalid"]);
}
?>