-- Optional: the server creates this automatically. Run manually if you prefer.
CREATE DATABASE IF NOT EXISTS student_management;
USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL,
  department VARCHAR(80) NOT NULL,
  year TINYINT NOT NULL,
  city VARCHAR(80) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO students (roll_no, name, email, phone, department, year, city) VALUES
('CS101', 'Priya Sharma', 'priya@example.com', '9876543210', 'Computer Science', 2, 'Chennai'),
('EC102', 'Arun Kumar', 'arun@example.com', '9123456780', 'Electronics', 3, 'Coimbatore'),
('ME103', 'Divya Lakshmi', 'divya@example.com', '9988776655', 'Mechanical', 1, 'Madurai');
