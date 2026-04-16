<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$con = mysqli_connect('localhost', 'root', '', 'school_database');

if (!$con) {
    echo json_encode(["result" => "Connection Failed"]);
    exit();
}

$rollno = $_GET['rollno'] ?? '';
$eng = $_GET['English'] ?? '';
$math = $_GET['Mathematics'] ?? '';
$sci = $_GET['Science'] ?? '';

if (!$rollno || !$eng || !$math || !$sci) {
    echo json_encode(["result" => "All fields required"]);
    exit();
}

$query = "UPDATE marks SET English='$eng', Mathematics='$math', Science='$sci' WHERE rollno='$rollno'";
$result = mysqli_query($con, $query);

if ($result) {
    echo json_encode(["result" => "Marks Updated Successfully"]);
} else {
    echo json_encode(["result" => "Update Failed"]);
}
?>