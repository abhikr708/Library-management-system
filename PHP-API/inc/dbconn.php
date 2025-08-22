<?php
    $hostname = "localhost:8111";
    $username = "root";
    $password = "";
    $database = "library";

    $conn = new mysqli($hostname, $username, $password, $database);

    // Check connection
    if($conn->connect_error){
        die("Connection failed:" .$conn->connect_error);
    }
?>