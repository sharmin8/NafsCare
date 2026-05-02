CREATE DATABASE IF NOT EXISTS namaz_db CHARACTER SET utf8mb4;
USE namaz_db;
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  gender ENUM('male','female') NOT NULL
);
CREATE TABLE IF NOT EXISTS prayers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  date DATE NOT NULL,
  prayer ENUM('fajr','dhuhr','asr','maghrib','isha') NOT NULL,
  status ENUM('done','missed','period') DEFAULT 'missed',
  UNIQUE KEY uq(user_id,date,prayer),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
