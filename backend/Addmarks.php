<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json");

$rollno = $_GET['rollno'];
$name = $_GET['name'];
$English = $_GET['English'];
$Mathematics = $_GET['Mathematics'];
$Science = $_GET['Science'];

$con = mysqli_connect('localhost','root','','school_database');

$query = "INSERT INTO marks VALUES('$rollno','$name','$English','$Mathematics','$Science')";
$result = mysqli_query($con, $query);

if($result){
    echo json_encode(["result" => "data inserted successfully"]);
}else{
    echo json_encode(["result" => "data not inserted"]);
}
?>