-- =========================================================
-- DELIFYCAMZ - MySQL Database Schema (For Project Walkthrough)
-- Covers Rubric Criteria 2 & 3: Database Design & Security
-- =========================================================

CREATE DATABASE IF NOT EXISTS delifycamz_db;
USE delifycamz_db;

-- 1. Members / Users Table (Authentication)
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Cameras Catalog Table (4 Store Categories)
CREATE TABLE cameras (
    camera_id INT AUTO_INCREMENT PRIMARY KEY,
    model_name VARCHAR(120) NOT NULL,
    category ENUM('Vintage', 'Newly Released', 'Limited Edition', 'Thrifted') NOT NULL,
    condition_grade VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_path VARCHAR(255) NOT NULL,
    in_stock BOOLEAN DEFAULT TRUE
);

-- 3. Pass the Click Applications Table (No ID Copies Stored for Privacy)
CREATE TABLE pass_the_click_applications (
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    applicant_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    contact_number VARCHAR(30) NOT NULL,
    age INT NOT NULL,
    id_verification_method ENUM('Emirates ID', 'Passport', 'Other approved verification') NOT NULL,
    currently_owns_camera ENUM('Yes', 'No') NOT NULL,
    financial_need ENUM('Yes', 'No') NOT NULL,
    referral_source VARCHAR(150),
    reason TEXT NOT NULL,
    agreed_to_policy BOOLEAN NOT NULL DEFAULT TRUE,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
