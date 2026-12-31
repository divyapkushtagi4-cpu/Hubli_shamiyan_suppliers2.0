-- Production MySQL Schema for Hubli Shamiyana Suppliers (Since 1988)
CREATE DATABASE IF NOT EXISTS `hubli_shamiyana_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `hubli_shamiyana_db`;

-- Enquiries table
CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `event_type` VARCHAR(80) NOT NULL,
  `event_date` VARCHAR(50) DEFAULT NULL,
  `event_location` VARCHAR(200) DEFAULT NULL,
  `guest_count` VARCHAR(50) DEFAULT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('new', 'in_review', 'contacted', 'closed') DEFAULT 'new',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Admin Users table
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `role` VARCHAR(50) DEFAULT 'admin',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Gallery Items table
CREATE TABLE IF NOT EXISTS `gallery_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `image_url` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `is_featured` TINYINT(1) DEFAULT 0,
  `is_published` TINYINT(1) DEFAULT 1,
  `display_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Wedding & Event Videos table
CREATE TABLE IF NOT EXISTS `event_videos` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `video_url` VARCHAR(255) NOT NULL,
  `thumbnail_url` VARCHAR(255) DEFAULT NULL,
  `is_instagram` TINYINT(1) DEFAULT 0,
  `instagram_url` VARCHAR(255) DEFAULT NULL,
  `description` TEXT,
  `is_featured` TINYINT(1) DEFAULT 0,
  `is_published` TINYINT(1) DEFAULT 1,
  `display_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Testimonials table
CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `client_name` VARCHAR(150) NOT NULL,
  `event_type` VARCHAR(100) NOT NULL,
  `location` VARCHAR(100) DEFAULT NULL,
  `quote` TEXT NOT NULL,
  `rating` INT DEFAULT 5,
  `is_published` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Contact / Company Info table
CREATE TABLE IF NOT EXISTS `company_info` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `company_name` VARCHAR(150) NOT NULL DEFAULT 'Hubli Shamiyana Suppliers',
  `founded_year` INT DEFAULT 1988,
  `tagline` VARCHAR(255) DEFAULT 'Celebrate With Us! Creating Grand Experiences Since 1988',
  `phone` VARCHAR(50) DEFAULT '+91 98452 50550',
  `phone_secondary` VARCHAR(50) DEFAULT '+91 94481 12345',
  `email` VARCHAR(100) DEFAULT 'hublishamiyana@gmail.com',
  `address` TEXT DEFAULT 'Opp. Shri Srinivas Garden, Kusugal Road, Keshwapur, Hubballi, Karnataka - 580023',
  `instagram_url` VARCHAR(255) DEFAULT 'https://www.instagram.com/hubli_shamiyana_',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Admin
INSERT IGNORE INTO `admin_users` (`id`, `username`, `password`, `name`, `role`) VALUES
(1, 'admin', 'admin123', 'Administrator', 'superadmin');

-- Seed Company Info
INSERT IGNORE INTO `company_info` (`id`, `company_name`, `founded_year`, `phone`, `email`, `address`, `instagram_url`) VALUES
(1, 'Hubli Shamiyana Suppliers', 1988, '+91 98452 50550', 'hublishamiyana@gmail.com', 'Opp. Shri Srinivas Garden, Kusugal Road, Keshwapur, Hubballi, Karnataka - 580023', 'https://www.instagram.com/hubli_shamiyana_');
