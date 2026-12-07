USE idea_forge;

-- Insert Sample Pets
INSERT IGNORE INTO pets (name, species, breed, age, medical_history, status, owner_id) VALUES 
('Bessie', 'Cow', 'Holstein', 4, 'Previous mastitis in 2024.', 'Healthy', 1),
('Bucky', 'Goat', 'Boer', 2, 'No major issues.', 'Under Treatment', 1),
('Peppa', 'Pig', 'Yorkshire', 1, 'Routine checkups.', 'Healthy', 1),
('Daisy', 'Cow', 'Jersey', 5, 'Milk fever last year.', 'Healthy', 1);

-- Insert Sample Appointments for Vet ID 1
INSERT IGNORE INTO appointments (pet_id, vet_id, date_time, reason, status, notes) VALUES 
(1, 1, DATE_ADD(NOW(), INTERVAL 1 DAY), 'Routine checkup and vaccination', 'Scheduled', 'Check for mastitis signs.'),
(2, 1, DATE_ADD(NOW(), INTERVAL 2 DAY), 'Treatment follow-up', 'Scheduled', 'Goat showing signs of weakness.'),
(3, 1, DATE_SUB(NOW(), INTERVAL 5 DAY), 'Swine fever vaccine', 'Completed', 'Vaccine administered successfully.'),
(4, 1, DATE_SUB(NOW(), INTERVAL 1 MONTH), 'General checkup', 'Completed', 'All clear.');

-- Insert Sample Risk Assessments for Farmer ID 1
INSERT IGNORE INTO risk_assessments (farmer_id, farm_name, animal_type, number_of_animals, location, water_quality, feed_protection, shed_cleaning, quarantine_protocol, sick_animal_isolation, vaccination_status, pest_control, risk_score, risk_level, recommendation) VALUES 
(1, 'Green Valley Farm', 'Cattle', 50, 'Pune, MH', 'Yes', 'Yes', 'Clean & Dry', 'Yes', 'Yes', 'Yes', 'Within 1 week', 15, 'Low Risk', 'Maintain current excellent biosecurity standards.'),
(1, 'Green Valley Farm', 'Goat', 20, 'Pune, MH', 'No', 'Yes', 'Needs Cleaning', 'No', 'No', 'Partial', 'Not recently', 75, 'High Risk', 'Immediate cleaning required. Isolate sick goats and begin vaccination protocol.'),
(1, 'Green Valley Farm', 'Poultry', 500, 'Pune, MH', 'Yes', 'No', 'Clean & Dry', 'Yes', 'Yes', 'Yes', 'Within 1 month', 45, 'Medium Risk', 'Improve feed protection from wild birds to prevent avian flu.');

-- Insert Sample Antibiotic Logs for Farmer ID 1
INSERT IGNORE INTO antibiotic_logs (farmer_id, medicine_name, animal_type, animal_id, disease, reason, dosage, frequency, start_date, end_date, withdrawal_period, veterinarian, batch_number, notes, compliance_status) VALUES 
(1, 'Oxytetracycline', 'Cattle', 'Bessie-01', 'Mastitis', 'Treatment of udder infection', '10ml', 'Once daily', DATE_SUB(CURDATE(), INTERVAL 10 DAY), DATE_SUB(CURDATE(), INTERVAL 3 DAY), 14, 'Dr Aryan Kashid', 'BAT-4059', 'Animal recovering well.', 'Completed'),
(1, 'Enrofloxacin', 'Goat', 'Bucky-01', 'Pneumonia', 'Respiratory issues', '5ml', 'Twice daily', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 5 DAY), 7, 'Dr Aryan Kashid', 'BAT-7732', 'Monitor breathing.', 'Active'),
(1, 'Amoxicillin', 'Pig', 'Peppa-02', 'Bacterial Infection', 'Skin lesions', '15ml', 'Once daily', DATE_SUB(CURDATE(), INTERVAL 2 DAY), DATE_ADD(CURDATE(), INTERVAL 3 DAY), 10, 'Dr Aryan Kashid', 'BAT-1102', 'Keep isolated.', 'Active');

-- Insert Sample Vet Medicines (Inventory) for Vet ID 1
INSERT IGNORE INTO vet_medicines (vet_id, name, stock, expiry_date) VALUES 
(1, 'Oxytetracycline Injection', 50, DATE_ADD(CURDATE(), INTERVAL 1 YEAR)),
(1, 'FMD Vaccine', 120, DATE_ADD(CURDATE(), INTERVAL 6 MONTH)),
(1, 'Dewormer (Albendazole)', 200, DATE_ADD(CURDATE(), INTERVAL 2 YEAR)),
(1, 'Amoxicillin Powder', 35, DATE_ADD(CURDATE(), INTERVAL 3 MONTH));
