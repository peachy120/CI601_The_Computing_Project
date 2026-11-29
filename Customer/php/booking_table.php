<?php

session_start();

require 'database.php';

header("Content-Type: application/json");

$login = false;

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        
    if (!isset($_SESSION['memberID'])) {
        $login = false;
        echo json_encode(["error" => "not_logged_in"]);
    } else {
        $login = true;
        echo json_encode(["login" => "true"]);
    }

    exit;

}

if($_SERVER['REQUEST_METHOD'] === 'POST') {

    if (isset($_SESSION['memberID'])) {
        $id = $_SESSION['memberID'];
        $name = null;
        $tel = null;
        $email = null;
    } else {
        $id = null;
        $name = $_POST['booking_table_name'];
        $tel = $_POST['booking_table_tel'];
        $email = $_POST['booking_table_email'];
    }
    $tableID = null;
    $roomID = null;
    $floor = null;
    $staffID = null;
    $date = $_POST['booking_table_date'];
    $startTime = $_POST['booking_table_startTime'];
    $endtime = null;
    $type = "TABLE";
    $with = $_POST['booking_table_with'];
    $minorNo = $_POST['booking_table_minor_no'];
    $adultNo = $_POST['booking_table_adult_no'];
    $elderlyNo = $_POST['booking_table_elderly_no'];
    $guestNo = $minorNo + $adultNo + $elderlyNo;
    $wheelchair = $_POST['booking_table_wheelchair'];
    $tableType = $_POST['booking_table_type'];
    $description = $_POST['booking_table_description'];
    $theme = null;
    $status = "PENDING";
    $madeDate = date('Y-m-d');
    $madeTime = date('H:i:s');
    $confirmDate = null;
    $confirmTime = null;

    $insertSQL = $database->prepare("INSERT INTO tBooking (memberID, tableID, roomID, floor, confirmStaffID, name, tel, email, date, startTime, endTime, type, bookingWith, guestNo_minor, guestNo_adult, guestNo_elderly, guestNo_total, hasWheelchair, tableType, description, theme, status, madeDate, madeTime, confirmDate, confirmTime)
                                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $insertSQL->bind_param('ssssssssssssssssssssssssss', $id, $tableID, $roomID, $floor, $staffID, $name, $tel, $email, $date, $startTime, $endtime, $type, $with, $minorNo, $adultNo, $elderlyNo, $guestNo, $wheelchair, $tableType, $description, $theme, $status, $madeDate, $madeTime, $confirmDate, $confirmTime);

    if ($insertSQL -> execute()) {
        $insertSQL->insert_id;
        header("Location: ../booking_table.html");
    } else {
        echo "Error: " . $insertSQL->error;
    }

}
?>