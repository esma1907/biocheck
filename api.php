<?php
header("Content-Type: application/json; charset=UTF-8");

$host = "localhost";
$user = "root";
$pass = "";
$dbname = "biocheck_db";

$conn = @new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    echo json_encode(["status" => "offline", "message" => "MySQL bağlantısı bekleniyor"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['action']) && $data['action'] === 'save_result') {
    $stmt = $conn->prepare("INSERT INTO sinav_sonuclari (dogru_sayisi, toplam_soru, puan) VALUES (?, ?, ?)");
    $stmt->bind_param("iii", $data['correct'], $data['total'], $data['score']);
    $stmt->execute();
    echo json_encode(["status" => "success", "message" => "Sınav sonucu MySQL veritabanına kaydedildi."]);
}
$conn->close();
?>
