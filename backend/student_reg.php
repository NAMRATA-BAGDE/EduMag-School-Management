<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

// Handle pre-flight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

// Receiving POST data
$rollno = $_POST['rollno'] ?? '';
$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$department = $_POST['department'] ?? '';
$password = $_POST['password'] ?? '';

// Database Connection
$con = mysqli_connect('localhost', 'root', '', 'school_database');

if (!$con) {
    echo json_encode(["result" => "Database connection failed"]);
    exit;
}

// Insert Query - Standard format
$q = "INSERT INTO student_info (rollno, name, email, department, password) 
      VALUES ('$rollno', '$name', '$email', '$department', '$password')";

$rs = mysqli_query($con, $q);
if ($rs) {
    echo json_encode(["result" => "Data inserted successfully"]);
} else {
    // Show exact error if query fails
    echo json_encode(["result" => "Error: " . mysqli_error($con)]);
}
?>