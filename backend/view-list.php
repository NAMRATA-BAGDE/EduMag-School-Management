<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

// Database connection
$con = mysqli_connect('localhost', 'root', '', 'school_database');

if (!$con) {
    echo json_encode(["error" => "Connection failed"]);
    exit();
}

// Saare students ka data nikalne ke liye query
$query = "SELECT * FROM marks";
$result = mysqli_query($con, $query);

$output = [];
while($row = mysqli_fetch_assoc($result)) {
    $output[] = $row;
}

// Data ko JSON format mein bhejna
echo json_encode($output);
?>