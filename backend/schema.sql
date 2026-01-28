CREATE DATABASE IF NOT EXISTS school_db;

USE school_db;

CREATE TABLE IF NOT EXISTS enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  academicYear VARCHAR(50),
  studentName VARCHAR(255) NOT NULL,
  parentName VARCHAR(255),
  mobile VARCHAR(20),
  email VARCHAR(255),
  pschool VARCHAR(255), -- Previous School
  studentClass VARCHAR(50),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
