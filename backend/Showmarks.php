<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: HEAD, GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Request-Method, Access-Control-Request-Headers, Authorization");
header('Content-Type: application/json');

$name = $_GET['name'];
$rollno = $_GET['rollno'];

$con = mysqli_connect('localhost', 'root', '', 'school_database');
// fetch data ref of name or rollno
$query = "SELECT * FROM marks WHERE name='$name' AND rollno='$rollno'";
$result = mysqli_query($con, $query);

$row = mysqli_fetch_assoc($result);
if($row) {
    // if student is found
    echo json_encode(["status" => "Valid", "data" => $row]);
} else {
    // If student not found
    echo $row;
    echo json_encode(["status" => "Invalid", "result" => "Student Not Found"]);
}
?>