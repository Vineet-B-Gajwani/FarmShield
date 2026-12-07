-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS idea_forge;
USE idea_forge;

-- ============================================
-- Farmers Table
-- ============================================
CREATE TABLE IF NOT EXISTS farmers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE DEFAULT NULL,
    mobile VARCHAR(10) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    dob DATE DEFAULT NULL,
    gender ENUM('male', 'female', 'other') DEFAULT NULL,
    farm_name VARCHAR(150) DEFAULT NULL,
    animal_type VARCHAR(50) DEFAULT NULL,
    animal_count INT DEFAULT 0,
    address TEXT DEFAULT NULL,
    village VARCHAR(100) DEFAULT NULL,
    taluka VARCHAR(100) DEFAULT NULL,
    district VARCHAR(100) DEFAULT NULL,
    state VARCHAR(100) DEFAULT NULL,
    pincode VARCHAR(6) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- Veterinarians Table
-- ============================================
CREATE TABLE IF NOT EXISTS veterinarians (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mobile VARCHAR(10) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    dob DATE DEFAULT NULL,
    gender ENUM('male', 'female', 'other') DEFAULT NULL,
    registration_number VARCHAR(50) UNIQUE DEFAULT NULL,
    hospital_name VARCHAR(150) DEFAULT NULL,
    specialization VARCHAR(100) DEFAULT NULL,
    experience INT DEFAULT 0,
    state VARCHAR(100) DEFAULT NULL,
    district VARCHAR(100) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- Risk Assessments Table
-- ============================================
CREATE TABLE IF NOT EXISTS risk_assessments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    farm_name VARCHAR(150) DEFAULT NULL,
    animal_type VARCHAR(50) DEFAULT NULL,
    number_of_animals INT DEFAULT 0,
    location VARCHAR(255) DEFAULT NULL,
    water_quality VARCHAR(10) DEFAULT 'Yes',
    feed_protection VARCHAR(10) DEFAULT 'Yes',
    shed_cleaning VARCHAR(30) DEFAULT 'Clean & Dry',
    quarantine_protocol VARCHAR(40) DEFAULT 'Yes',
    sick_animal_isolation VARCHAR(10) DEFAULT 'Yes',
    vaccination_status VARCHAR(20) DEFAULT 'Yes',
    pest_control VARCHAR(30) DEFAULT 'Within 1 week',
    risk_score INT DEFAULT 0,
    risk_level ENUM('Low Risk', 'Medium Risk', 'High Risk') DEFAULT 'Low Risk',
    recommendation TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE
);

-- ============================================
-- Antibiotic Logs Table
-- ============================================
CREATE TABLE IF NOT EXISTS antibiotic_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    medicine_name VARCHAR(100) NOT NULL,
    animal_type VARCHAR(50) DEFAULT NULL,
    animal_id VARCHAR(50) DEFAULT NULL,
    disease VARCHAR(150) DEFAULT NULL,
    reason TEXT DEFAULT NULL,
    dosage VARCHAR(100) DEFAULT NULL,
    frequency VARCHAR(100) DEFAULT NULL,
    start_date DATE DEFAULT NULL,
    end_date DATE DEFAULT NULL,
    withdrawal_period INT DEFAULT 0,
    veterinarian VARCHAR(100) DEFAULT NULL,
    batch_number VARCHAR(50) DEFAULT NULL,
    notes TEXT DEFAULT NULL,
    compliance_status ENUM('Active', 'Completed', 'Overdue') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE
);

-- ============================================
-- Activities Table (auto-populated by API)
-- ============================================
CREATE TABLE IF NOT EXISTS activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    date DATE NOT NULL,
    animal VARCHAR(100) DEFAULT NULL,
    activity VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE
);

-- ============================================
-- Pets / Patients Table
-- ============================================
CREATE TABLE IF NOT EXISTS pets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    species VARCHAR(100) NOT NULL,
    breed VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    medical_history TEXT DEFAULT NULL,
    status VARCHAR(50) DEFAULT 'Healthy',
    owner_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES farmers(id) ON DELETE CASCADE
);

-- ============================================
-- Appointments Table
-- ============================================
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT NOT NULL,
    vet_id INT NOT NULL,
    date_time DATETIME NOT NULL,
    reason TEXT NOT NULL,
    status ENUM('Scheduled', 'Completed', 'Cancelled') DEFAULT 'Scheduled',
    notes TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    FOREIGN KEY (vet_id) REFERENCES veterinarians(id) ON DELETE CASCADE
);

-- ============================================
-- Disease Alerts Table
-- ============================================
CREATE TABLE IF NOT EXISTS disease_alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    disease VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,
    severity ENUM('high', 'medium', 'low') DEFAULT 'medium',
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert some default alerts so it's not empty
INSERT IGNORE INTO disease_alerts (id, disease, location, severity, description) VALUES 
(1, 'Foot and Mouth Disease', 'District A (15km away)', 'high', 'Suspected outbreak reported in neighboring district. Immediate vaccination recommended.'),
(2, 'Avian Influenza', 'District B (40km away)', 'medium', 'Confirmed cases in poultry farms. Enhance biosecurity protocols.');

-- ============================================
-- Vet Medicines (Inventory) Table
-- ============================================
CREATE TABLE IF NOT EXISTS vet_medicines (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vet_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    expiry_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vet_id) REFERENCES veterinarians(id) ON DELETE CASCADE
);

-- ============================================
-- Chat History Table
-- ============================================
CREATE TABLE IF NOT EXISTS chat_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES farmers(id) ON DELETE CASCADE
);
