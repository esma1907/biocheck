CREATE DATABASE IF NOT EXISTS biocheck_db CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;
USE biocheck_db;

CREATE TABLE IF NOT EXISTS sinav_sonuclari (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dogru_sayisi INT NOT NULL,
    toplam_soru INT NOT NULL,
    puan INT NOT NULL,
    tarih TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS organ_notlari (
    id INT AUTO_INCREMENT PRIMARY KEY,
    organ_adi VARCHAR(100) NOT NULL,
    latince_adi VARCHAR(100) NOT NULL,
    aciklama TEXT NOT NULL
);
