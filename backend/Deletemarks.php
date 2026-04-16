<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

// Database connection
$con = mysqli_connect('localhost', 'root', '', 'school_database');

if (!$con) {
    echo json_encode(["result" => "Connection Failed"]);
    exit();
}

// React se rollno receive karna
$rollno = $_GET['rollno'];

// Delete Query
$query = "DELETE FROM marks WHERE rollno='$rollno'";
$result = mysqli_query($con, $query);

if ($result) {
    echo json_encode(["result" => "Student Record Deleted Successfully"]);
} else {
    echo json_encode(["result" => "Error: Could not delete record"]);
}
?>