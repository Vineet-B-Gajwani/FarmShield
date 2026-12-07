const express = require("express");
require("dotenv").config();
const mysql = require("mysql2/promise");
const app = express();
app.use(express.json());
const path = require("path");
const bcrypt = require("bcrypt");
const session = require("express-session");
const cors = require("cors");
const crypto = require('crypto');
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Gemini API (key taken from .env)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// ============================================
// MySQL Connection Pool Setup
// ============================================
let dbPool;
async function initializeDatabase() {
    try {
        const dbName = process.env.DB_NAME || "idea_forge";

        // Initialize the connection pool using environmental variables
        dbPool = mysql.createPool({
            host: process.env.DB_HOST || "localhost",
            user: process.env.DB_USER || "root",
            password: process.env.DB_PASSWORD || "",
            database: dbName,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
        });

        // Test database connection on startup
        const connection = await dbPool.getConnection();
        console.log("✅ MySQL database connected successfully");
        connection.release();
    } catch (err) {
        console.error("❌ MySQL Database Connection Failed:", err.message);
        process.exit(1);
    }
}

// Start database initialization
initializeDatabase();


app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],     // Allow both possible React ports
    credentials: true,                    // important for sessions/cookies
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(
    session({
        secret: process.env.SECRET_KEY,
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: false,       // false for HTTP on localhost
            sameSite: 'lax',    // allows cookie to be sent on cross-port fetch with credentials:include
            httpOnly: true,     // prevents JS from reading the cookie (security best practice)
            maxAge: 1000 * 60 * 60 * 24  // 24-hour session lifetime
        }
    })
);

const SALT_ROUNDS = 10;

// ============================================
// Auth Routes
// ============================================

// ------ Farmer Signup ------
app.post("/api/auth/signup/farmer", async (req, res) => {
    try {
        const {
            fullName, email, mobile, password,
            dob, gender, farmName, animalType, animalCount,
            address, village, taluka, district, state, pincode
        } = req.body;

        // Validate required fields
        if (!fullName || !mobile || !password) {
            return res.status(400).json({ error: "Full name, mobile, and password are required." });
        }

        // Check if mobile already exists
        const [existingMobile] = await dbPool.query(
            "SELECT id FROM farmers WHERE mobile = ?", [mobile]
        );
        if (existingMobile.length > 0) {
            return res.status(409).json({ error: "A farmer with this mobile number already exists." });
        }

        // Check if email already exists (only if provided)
        if (email && email.trim() !== '') {
            const [existingEmail] = await dbPool.query(
                "SELECT id FROM farmers WHERE email = ?", [email]
            );
            if (existingEmail.length > 0) {
                return res.status(409).json({ error: "A farmer with this email already exists." });
            }
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        // Insert into database
        const [result] = await dbPool.query(
            `INSERT INTO farmers 
             (full_name, email, mobile, password_hash, dob, gender, farm_name, animal_type, animal_count, address, village, taluka, district, state, pincode)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                fullName,
                (email && email.trim() !== '') ? email : null,
                mobile,
                passwordHash,
                dob || null,
                gender || null,
                farmName || null,
                animalType || null,
                animalCount || 0,
                address || null,
                village || null,
                taluka || null,
                district || null,
                state || null,
                pincode || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Farmer registered successfully.",
            data: { id: result.insertId, fullName, mobile, role: "farmer" }
        });

    } catch (err) {
        console.error("Farmer signup error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Veterinarian Signup ------
app.post("/api/auth/signup/veterinarian", async (req, res) => {
    try {
        const {
            fullName, email, mobile, password,
            dob, gender, registrationNumber, hospitalName,
            specialization, experience, state, district
        } = req.body;

        // Validate required fields
        if (!fullName || !email || !mobile || !password) {
            return res.status(400).json({ error: "Full name, email, mobile, and password are required." });
        }

        // Check if email already exists
        const [existingEmail] = await dbPool.query(
            "SELECT id FROM veterinarians WHERE email = ?", [email]
        );
        if (existingEmail.length > 0) {
            return res.status(409).json({ error: "A veterinarian with this email already exists." });
        }

        // Check if mobile already exists
        const [existingMobile] = await dbPool.query(
            "SELECT id FROM veterinarians WHERE mobile = ?", [mobile]
        );
        if (existingMobile.length > 0) {
            return res.status(409).json({ error: "A veterinarian with this mobile number already exists." });
        }

        // Check if registration number already exists (if provided)
        if (registrationNumber) {
            const [existingReg] = await dbPool.query(
                "SELECT id FROM veterinarians WHERE registration_number = ?", [registrationNumber]
            );
            if (existingReg.length > 0) {
                return res.status(409).json({ error: "This registration number is already in use." });
            }
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        // Insert into database
        const [result] = await dbPool.query(
            `INSERT INTO veterinarians 
             (full_name, email, mobile, password_hash, dob, gender, registration_number, hospital_name, specialization, experience, state, district)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                fullName,
                email,
                mobile,
                passwordHash,
                dob || null,
                gender || null,
                registrationNumber || null,
                hospitalName || null,
                specialization || null,
                experience || 0,
                state || null,
                district || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Veterinarian registered successfully.",
            data: { id: result.insertId, fullName, email, role: "veterinarian" }
        });

    } catch (err) {
        console.error("Vet signup error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Login ------
app.post("/api/auth/login", async (req, res) => {
    try {
        const { identifier, password, role } = req.body;

        if (!identifier || !password || !role) {
            return res.status(400).json({ error: "Identifier, password, and role are required." });
        }

        let user;

        if (role === "farmer") {
            // Farmer logs in with mobile number
            const [rows] = await dbPool.query(
                "SELECT * FROM farmers WHERE mobile = ?", [identifier]
            );
            user = rows[0];
        } else if (role === "veterinarian") {
            // Vet logs in with email
            const [rows] = await dbPool.query(
                "SELECT * FROM veterinarians WHERE email = ?", [identifier]
            );
            user = rows[0];
        } else {
            return res.status(400).json({ error: "Invalid role. Must be 'farmer' or 'veterinarian'." });
        }

        if (!user) {
            return res.status(401).json({ error: "Invalid credentials." });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(password, user.password_hash);
        if (!passwordMatch) {
            return res.status(401).json({ error: "Invalid credentials." });
        }

        // Build session user object (exclude password_hash)
        const { password_hash, ...safeUser } = user;
        const sessionUser = {
            id: safeUser.id,
            name: safeUser.full_name,
            email: safeUser.email,
            mobile: safeUser.mobile,
            role: role,
        };

        // Store user in session
        req.session.user = sessionUser;

        res.json({
            success: true,
            message: "Logged in successfully.",
            user: sessionUser
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Get Current User (Session Check) ------
app.get("/api/auth/me", (req, res) => {
    if (req.session && req.session.user) {
        return res.json({ success: true, user: req.session.user });
    }
    return res.status(401).json({ error: "Not authenticated." });
});

// ------ Logout ------
app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Logout error:", err);
            return res.status(500).json({ error: "Failed to logout." });
        }
        res.clearCookie("connect.sid");
        res.json({ success: true, message: "Logged out successfully." });
    });
});


// ============================================
// Auth Middleware
// ============================================
function requireAuth(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }
    return res.status(401).json({ error: "Not authenticated." });
}

// ============================================
// Risk Score Calculation (server-side)
// ============================================
function calculateRisk(form) {
    let score = 0;
    if (form.water_quality === 'No') score += 15;
    if (form.feed_protection === 'No') score += 15;
    if (form.shed_cleaning === 'Damp') score += 10;
    if (form.shed_cleaning === 'Heavily Soiled') score += 20;
    if (form.quarantine_protocol === 'No') score += 20;
    if (form.sick_animal_isolation === 'No') score += 20;
    if (form.vaccination_status === 'Pending') score += 10;
    if (form.vaccination_status === 'No') score += 20;
    if (form.pest_control === 'Within 2 weeks') score += 10;
    if (form.pest_control === 'Over a month ago') score += 20;
    const level = score <= 20 ? 'Low Risk' : score <= 50 ? 'Medium Risk' : 'High Risk';
    return { score, level };
}

function generateRecommendations(form) {
    const recs = [];
    if (form.water_quality === 'No') recs.push('💧 Treat/chlorinate livestock drinking water daily to prevent waterborne diseases.');
    if (form.feed_protection === 'No') recs.push('🌾 Seal feed storage completely — rodents and wild birds spread deadly pathogens.');
    if (form.shed_cleaning !== 'Clean & Dry') recs.push('🧹 Clean and dry barn floors — wet/soiled bedding causes respiratory and hoof diseases.');
    if (form.quarantine_protocol === 'No') recs.push('🚧 Quarantine ALL new animals for at least 21 days before joining the main herd.');
    if (form.sick_animal_isolation === 'No') recs.push('🏥 Isolate sick animals immediately to prevent disease spread to the healthy herd.');
    if (form.vaccination_status !== 'Yes') recs.push('💉 Update all vaccinations — FMD, HS, Newcastle Disease vaccines are mandatory.');
    if (form.pest_control !== 'Within 1 week') recs.push('🦟 Spray insecticide weekly — flies and mosquitoes transmit multiple livestock diseases.');
    if (recs.length === 0) recs.push('✅ Excellent biosecurity! Continue current practices and schedule the next assessment in 2 weeks.');
    return recs.join('\n');
}

// ============================================
// Farmer Profile Routes
// ============================================

// ------ Get Profile ------
app.get("/api/farmer/profile", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const [rows] = await dbPool.query(
            "SELECT id, full_name, email, mobile, dob, gender, farm_name, animal_type, animal_count, address, village, taluka, district, state, pincode, created_at FROM farmers WHERE id = ?",
            [farmerId]
        );
        if (rows.length === 0) return res.status(404).json({ error: "Farmer not found." });
        res.json({ success: true, profile: rows[0] });
    } catch (err) {
        console.error("Get profile error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Update Profile ------
app.put("/api/farmer/profile", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const { full_name, email, mobile, farm_name, animal_type, animal_count, address, village, taluka, district, state, pincode } = req.body;

        await dbPool.query(
            `UPDATE farmers SET
                full_name = COALESCE(?, full_name),
                email = COALESCE(?, email),
                mobile = COALESCE(?, mobile),
                farm_name = COALESCE(?, farm_name),
                animal_type = COALESCE(?, animal_type),
                animal_count = COALESCE(?, animal_count),
                address = COALESCE(?, address),
                village = COALESCE(?, village),
                taluka = COALESCE(?, taluka),
                district = COALESCE(?, district),
                state = COALESCE(?, state),
                pincode = COALESCE(?, pincode)
            WHERE id = ?`,
            [full_name, email, mobile, farm_name, animal_type, animal_count, address, village, taluka, district, state, pincode, farmerId]
        );

        // Update session with new name if changed
        if (full_name) req.session.user.name = full_name;
        if (email) req.session.user.email = email;
        if (mobile) req.session.user.mobile = mobile;

        // Return updated profile
        const [rows] = await dbPool.query(
            "SELECT id, full_name, email, mobile, dob, gender, farm_name, animal_type, animal_count, address, village, taluka, district, state, pincode, created_at FROM farmers WHERE id = ?",
            [farmerId]
        );

        res.json({ success: true, message: "Profile updated.", profile: rows[0] });
    } catch (err) {
        console.error("Update profile error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Change Password ------
app.put("/api/farmer/password", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: "Current and new passwords are required." });
        }
        if (newPassword.length < 6) {
            return res.status(400).json({ error: "New password must be at least 6 characters." });
        }

        // Verify current password
        const [rows] = await dbPool.query("SELECT password_hash FROM farmers WHERE id = ?", [farmerId]);
        if (rows.length === 0) return res.status(404).json({ error: "Farmer not found." });

        const match = await bcrypt.compare(currentPassword, rows[0].password_hash);
        if (!match) return res.status(401).json({ error: "Current password is incorrect." });

        // Hash and update
        const newHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
        await dbPool.query("UPDATE farmers SET password_hash = ? WHERE id = ?", [newHash, farmerId]);

        res.json({ success: true, message: "Password changed successfully." });
    } catch (err) {
        console.error("Change password error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ============================================
// Farmer Dashboard Route
// ============================================
app.get("/api/farmer/dashboard", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;

        // Get farmer info
        const [farmerRows] = await dbPool.query(
            "SELECT animal_count, farm_name FROM farmers WHERE id = ?", [farmerId]
        );
        const totalAnimals = farmerRows[0]?.animal_count || 0;
        const farmName = farmerRows[0]?.farm_name || 'My Farm';

        // Count antibiotics this month
        const [abCountRows] = await dbPool.query(
            `SELECT COUNT(*) as cnt FROM antibiotic_logs
             WHERE farmer_id = ? AND MONTH(created_at) = MONTH(CURRENT_DATE()) AND YEAR(created_at) = YEAR(CURRENT_DATE())`,
            [farmerId]
        );
        const antibioticsThisMonth = abCountRows[0]?.cnt || 0;

        // Count active (sick) antibiotics
        const [sickRows] = await dbPool.query(
            "SELECT COUNT(*) as cnt FROM antibiotic_logs WHERE farmer_id = ? AND compliance_status = 'Active'",
            [farmerId]
        );
        const sickAnimals = sickRows[0]?.cnt || 0;

        // Risk distribution
        const [riskRows] = await dbPool.query(
            `SELECT risk_level, COUNT(*) as cnt FROM risk_assessments WHERE farmer_id = ? GROUP BY risk_level`,
            [farmerId]
        );
        const riskDistribution = [
            { name: 'Low Risk', value: 0, color: '#16a34a' },
            { name: 'Medium Risk', value: 0, color: '#f59e0b' },
            { name: 'High Risk', value: 0, color: '#dc2626' },
        ];
        riskRows.forEach(r => {
            const found = riskDistribution.find(d => d.name === r.risk_level);
            if (found) found.value = r.cnt;
        });

        // Monthly antibiotic usage (last 7 months)
        const [monthlyUsage] = await dbPool.query(
            `SELECT DATE_FORMAT(created_at, '%b') as month, COUNT(*) as count
             FROM antibiotic_logs WHERE farmer_id = ?
             GROUP BY YEAR(created_at), MONTH(created_at), DATE_FORMAT(created_at, '%b')
             ORDER BY YEAR(created_at), MONTH(created_at)
             LIMIT 7`,
            [farmerId]
        );

        // Recent activities (last 10)
        const [activityRows] = await dbPool.query(
            "SELECT id, date, animal, activity, status FROM activities WHERE farmer_id = ? ORDER BY date DESC, id DESC LIMIT 10",
            [farmerId]
        );

        res.json({
            success: true,
            stats: {
                totalAnimals,
                healthyAnimals: Math.max(0, totalAnimals - sickAnimals),
                sickAnimals,
                antibioticsThisMonth,
            },
            farmName,
            riskDistribution,
            medicineUsageData: monthlyUsage,
            healthData: [
                { name: 'Healthy', value: Math.max(0, totalAnimals - sickAnimals), color: '#16a34a' },
                { name: 'Sick', value: sickAnimals, color: '#dc2626' },
            ],
            recentActivities: activityRows,
        });
    } catch (err) {
        console.error("Dashboard error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ============================================
// Risk Assessment Routes
// ============================================

// ------ List All ------
app.get("/api/farmer/risk-assessments", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const [rows] = await dbPool.query(
            `SELECT id, farm_name, animal_type, number_of_animals, location,
                    water_quality, feed_protection, shed_cleaning, quarantine_protocol,
                    sick_animal_isolation, vaccination_status, pest_control,
                    risk_score, risk_level, recommendation,
                    DATE_FORMAT(created_at, '%Y-%m-%d') as date
             FROM risk_assessments WHERE farmer_id = ? ORDER BY created_at DESC`,
            [farmerId]
        );
        res.json({ success: true, assessments: rows });
    } catch (err) {
        console.error("List risk assessments error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Create ------
app.post("/api/farmer/risk-assessments", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const {
            farm_name, animal_type, number_of_animals, location,
            water_quality, feed_protection, shed_cleaning,
            quarantine_protocol, sick_animal_isolation, vaccination_status, pest_control
        } = req.body;

        if (!animal_type || !number_of_animals) {
            return res.status(400).json({ error: "Animal type and number of animals are required." });
        }

        // Calculate risk server-side
        const { score, level } = calculateRisk(req.body);
        const recommendation = generateRecommendations(req.body);

        const [result] = await dbPool.query(
            `INSERT INTO risk_assessments
             (farmer_id, farm_name, animal_type, number_of_animals, location,
              water_quality, feed_protection, shed_cleaning, quarantine_protocol,
              sick_animal_isolation, vaccination_status, pest_control,
              risk_score, risk_level, recommendation)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [farmerId, farm_name, animal_type, number_of_animals, location,
             water_quality, feed_protection, shed_cleaning, quarantine_protocol,
             sick_animal_isolation, vaccination_status, pest_control,
             score, level, recommendation]
        );

        const newAssessment = {
            id: result.insertId,
            date: new Date().toISOString().split('T')[0],
            farm_name, animal_type, number_of_animals, location,
            water_quality, feed_protection, shed_cleaning, quarantine_protocol,
            sick_animal_isolation, vaccination_status, pest_control,
            risk_score: score, risk_level: level, recommendation,
        };

        // Auto-create activity
        await dbPool.query(
            "INSERT INTO activities (farmer_id, date, animal, activity, status) VALUES (?, CURDATE(), ?, ?, ?)",
            [farmerId, `${animal_type} (${number_of_animals})`, `Risk Assessment — ${level}`, level]
        );

        res.status(201).json({ success: true, assessment: newAssessment });
    } catch (err) {
        console.error("Create risk assessment error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Delete ------
app.delete("/api/farmer/risk-assessments/:id", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const assessmentId = req.params.id;

        const [result] = await dbPool.query(
            "DELETE FROM risk_assessments WHERE id = ? AND farmer_id = ?",
            [assessmentId, farmerId]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Assessment not found." });
        }
        res.json({ success: true, message: "Assessment deleted." });
    } catch (err) {
        console.error("Delete risk assessment error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ============================================
// Antibiotic Monitoring Routes
// ============================================

// ------ List All ------
app.get("/api/farmer/antibiotics", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const [rows] = await dbPool.query(
            `SELECT id, medicine_name, animal_type, animal_id, disease, reason, dosage, frequency,
                    DATE_FORMAT(start_date, '%Y-%m-%d') as start_date,
                    DATE_FORMAT(end_date, '%Y-%m-%d') as end_date,
                    withdrawal_period, veterinarian, batch_number, notes, compliance_status
             FROM antibiotic_logs WHERE farmer_id = ? ORDER BY created_at DESC`,
            [farmerId]
        );
        res.json({ success: true, antibiotics: rows });
    } catch (err) {
        console.error("List antibiotics error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Create ------
app.post("/api/farmer/antibiotics", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const {
            medicine_name, animal_type, animal_id, disease, reason,
            dosage, frequency, start_date, end_date,
            withdrawal_period, veterinarian, batch_number, notes, compliance_status
        } = req.body;

        if (!medicine_name || !disease || !dosage || !start_date || !end_date) {
            return res.status(400).json({ error: "Medicine name, disease, dosage, start date, and end date are required." });
        }

        const [result] = await dbPool.query(
            `INSERT INTO antibiotic_logs
             (farmer_id, medicine_name, animal_type, animal_id, disease, reason,
              dosage, frequency, start_date, end_date, withdrawal_period,
              veterinarian, batch_number, notes, compliance_status)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [farmerId, medicine_name, animal_type, animal_id, disease, reason,
             dosage, frequency, start_date, end_date, withdrawal_period || 0,
             veterinarian, batch_number, notes, compliance_status || 'Active']
        );

        const newLog = {
            id: result.insertId,
            medicine_name, animal_type, animal_id, disease, reason,
            dosage, frequency, start_date, end_date, withdrawal_period: withdrawal_period || 0,
            veterinarian, batch_number, notes, compliance_status: compliance_status || 'Active',
        };

        // Auto-create activity
        await dbPool.query(
            "INSERT INTO activities (farmer_id, date, animal, activity, status) VALUES (?, CURDATE(), ?, ?, ?)",
            [farmerId, `${animal_type} (${animal_id || 'N/A'})`, `${medicine_name} Treatment Started`, compliance_status || 'Active']
        );

        res.status(201).json({ success: true, antibiotic: newLog });
    } catch (err) {
        console.error("Create antibiotic log error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Update ------
app.put("/api/farmer/antibiotics/:id", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const logId = req.params.id;
        const {
            medicine_name, animal_type, animal_id, disease, reason,
            dosage, frequency, start_date, end_date,
            withdrawal_period, veterinarian, batch_number, notes, compliance_status
        } = req.body;

        const [result] = await dbPool.query(
            `UPDATE antibiotic_logs SET
                medicine_name = ?, animal_type = ?, animal_id = ?, disease = ?, reason = ?,
                dosage = ?, frequency = ?, start_date = ?, end_date = ?,
                withdrawal_period = ?, veterinarian = ?, batch_number = ?, notes = ?, compliance_status = ?
             WHERE id = ? AND farmer_id = ?`,
            [medicine_name, animal_type, animal_id, disease, reason,
             dosage, frequency, start_date, end_date,
             withdrawal_period || 0, veterinarian, batch_number, notes, compliance_status || 'Active',
             logId, farmerId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Antibiotic log not found." });
        }

        res.json({ success: true, message: "Treatment updated.", antibiotic: { id: parseInt(logId), ...req.body } });
    } catch (err) {
        console.error("Update antibiotic log error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Delete ------
app.delete("/api/farmer/antibiotics/:id", requireAuth, async (req, res) => {
    try {
        const farmerId = req.session.user.id;
        const logId = req.params.id;

        const [result] = await dbPool.query(
            "DELETE FROM antibiotic_logs WHERE id = ? AND farmer_id = ?",
            [logId, farmerId]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Antibiotic log not found." });
        }
        res.json({ success: true, message: "Treatment deleted." });
    } catch (err) {
        console.error("Delete antibiotic log error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});


// ============================================
// Vet Features (Pets, Appointments, Dashboard)
// ============================================

// ------ Vet Dashboard ------
app.get("/api/vet/dashboard", requireAuth, async (req, res) => {
    try {
        const vetId = req.session.user.id;
        
        let totalPets = 0, pendingVisits = 0, totalFarms = 0, riskAssessments = 0;
        let upcomingVisits = [];
        let recentAlertsData = [];

        try {
            const [[row]] = await dbPool.query(`SELECT COUNT(*) as cnt FROM pets`);
            totalPets = row.cnt;
        } catch (e) { /* table may not exist yet */ }

        try {
            const [[row]] = await dbPool.query(
                `SELECT COUNT(*) as cnt FROM appointments WHERE vet_id = ? AND status = 'Scheduled'`, [vetId]
            );
            pendingVisits = row.cnt;
        } catch (e) { /* table may not exist yet */ }

        try {
            const [[row]] = await dbPool.query(`SELECT COUNT(*) as cnt FROM farmers`);
            totalFarms = row.cnt;
        } catch (e) {}

        try {
            const [[row]] = await dbPool.query(`SELECT COUNT(*) as cnt FROM risk_assessments`);
            riskAssessments = row.cnt;
        } catch (e) {}
        
        try {
            const [rows] = await dbPool.query(
                `SELECT a.id, a.date_time as date, f.farm_name as farmName, f.full_name as farmerName
                 FROM appointments a 
                 JOIN pets p ON a.pet_id = p.id
                 JOIN farmers f ON p.owner_id = f.id
                 WHERE a.vet_id = ? AND a.status = 'Scheduled' AND a.date_time >= NOW()
                 ORDER BY a.date_time ASC LIMIT 5`,
                [vetId]
            );
            upcomingVisits = rows;
        } catch (e) {}

        try {
            const [rows] = await dbPool.query(
                `SELECT id, farm_name as type, recommendation as message, 'high' as severity, DATE_FORMAT(created_at, '%Y-%m-%d') as date
                 FROM risk_assessments WHERE risk_level = 'High Risk' ORDER BY created_at DESC LIMIT 5`
            );
            recentAlertsData = rows;
        } catch (e) {}

        res.json({
            animalsUnderCare: totalPets || 0,
            pendingVisits: pendingVisits || 0,
            totalFarms: totalFarms || 0,
            riskAssessments: riskAssessments || 0,
            chartData: [
                { name: 'Jan', cases: 120 }, { name: 'Feb', cases: 150 }, { name: 'Mar', cases: 180 },
                { name: 'Apr', cases: 140 }, { name: 'May', cases: 210 }, { name: 'Jun', cases: 250 }
            ],
            upcomingVisits,
            recentAlerts: recentAlertsData.length ? recentAlertsData : [
                { id: 1, type: 'Disease Outbreak', message: 'Avian Influenza detected in nearby district.', severity: 'high', date: 'Today' }
            ]
        });
    } catch (err) {
        console.error("Vet dashboard error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Get All Pets (Patients) ------
app.get("/api/vet/pets", requireAuth, async (req, res) => {
    try {
        const [rows] = await dbPool.query(
            `SELECT p.id, p.name as tag, p.species as type, p.breed, p.age, p.medical_history, p.status, p.owner_id, f.full_name as owner
             FROM pets p
             JOIN farmers f ON p.owner_id = f.id
             ORDER BY p.created_at DESC`
        );
        res.json(rows);
    } catch (err) {
        console.error("Get pets error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Add Pet ------
app.post("/api/vet/pets", requireAuth, async (req, res) => {
    try {
        const { name, species, breed, age, medical_history, owner_id } = req.body;
        if (!name || !species || !breed || age === undefined || !owner_id) {
            return res.status(400).json({ error: "Missing required fields." });
        }
        const [result] = await dbPool.query(
            `INSERT INTO pets (name, species, breed, age, medical_history, owner_id) VALUES (?, ?, ?, ?, ?, ?)`,
            [name, species, breed, age, medical_history, owner_id]
        );
        res.status(201).json({ id: result.insertId, ...req.body, status: 'Healthy' });
    } catch (err) {
        console.error("Add pet error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Update Pet ------
app.patch("/api/vet/pets/:id", requireAuth, async (req, res) => {
    try {
        const petId = req.params.id;
        const { medical_history, status } = req.body;
        
        const updates = [];
        const values = [];
        if (medical_history !== undefined) { updates.push("medical_history = ?"); values.push(medical_history); }
        if (status !== undefined) { updates.push("status = ?"); values.push(status); }
        
        if (updates.length === 0) return res.status(400).json({ error: "Nothing to update." });
        
        values.push(petId);
        await dbPool.query(`UPDATE pets SET ${updates.join(', ')} WHERE id = ?`, values);
        
        res.json({ success: true, message: "Pet updated." });
    } catch (err) {
        console.error("Update pet error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Get All Appointments ------
app.get("/api/vet/appointments", requireAuth, async (req, res) => {
    try {
        const [rows] = await dbPool.query(
            `SELECT a.id, a.date_time, a.reason, a.status, a.notes, 
                    p.name as pet_name, p.species as pet_type,
                    f.full_name as owner_name, v.full_name as vet_name
             FROM appointments a
             JOIN pets p ON a.pet_id = p.id
             JOIN farmers f ON p.owner_id = f.id
             JOIN veterinarians v ON a.vet_id = v.id
             ORDER BY a.date_time ASC`
        );
        res.json(rows);
    } catch (err) {
        console.error("Get appointments error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Book Appointment ------
app.post("/api/vet/appointments", requireAuth, async (req, res) => {
    try {
        const { pet_id, vet_id, date_time, reason, notes } = req.body;
        if (!pet_id || !vet_id || !date_time || !reason) {
            return res.status(400).json({ error: "Missing required fields." });
        }
        
        const [result] = await dbPool.query(
            `INSERT INTO appointments (pet_id, vet_id, date_time, reason, notes, status) VALUES (?, ?, ?, ?, ?, 'Scheduled')`,
            [pet_id, vet_id, date_time, reason, notes]
        );
        res.status(201).json({ id: result.insertId, pet_id, vet_id, date_time, reason, notes, status: 'Scheduled' });
    } catch (err) {
        console.error("Book appointment error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Update Appointment Status ------
app.patch("/api/vet/appointments/:id/status", requireAuth, async (req, res) => {
    try {
        const appointmentId = req.params.id;
        const { status } = req.body;
        
        if (!['Scheduled', 'Completed', 'Cancelled'].includes(status)) {
            return res.status(400).json({ error: "Invalid status." });
        }
        
        await dbPool.query(`UPDATE appointments SET status = ? WHERE id = ?`, [status, appointmentId]);
        res.json({ success: true, message: "Appointment status updated." });
    } catch (err) {
        console.error("Update appointment status error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Cancel Appointment (Soft Cancel) ------
app.delete("/api/vet/appointments/:id", requireAuth, async (req, res) => {
    try {
        const appointmentId = req.params.id;
        await dbPool.query(`UPDATE appointments SET status = 'Cancelled' WHERE id = ?`, [appointmentId]);
        res.json({ success: true, message: "Appointment cancelled." });
    } catch (err) {
        console.error("Cancel appointment error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Vets Directory ------
app.get("/api/vets", async (req, res) => {
    try {
        const [rows] = await dbPool.query(`SELECT id, full_name, email, mobile, specialization, experience_years, clinic_address FROM veterinarians`);
        res.json(rows);
    } catch (err) {
        console.error("Get vets error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

app.get("/api/vets/:id", async (req, res) => {
    try {
        const vetId = req.params.id;
        const [rows] = await dbPool.query(`SELECT id, full_name, email, mobile, specialization, experience_years, clinic_address FROM veterinarians WHERE id = ?`, [vetId]);
        if (rows.length === 0) return res.status(404).json({ error: "Vet not found." });
        res.json(rows[0]);
    } catch (err) {
        console.error("Get vet error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Disease Alerts ------
app.get("/api/vet/disease-alerts", requireAuth, async (req, res) => {
    try {
        const [rows] = await dbPool.query(
            `SELECT id, disease, location, severity, description,
             CASE 
                WHEN TIMESTAMPDIFF(HOUR, created_at, NOW()) < 24 THEN CONCAT(TIMESTAMPDIFF(HOUR, created_at, NOW()), ' hours ago')
                ELSE CONCAT(TIMESTAMPDIFF(DAY, created_at, NOW()), ' days ago')
             END as time
             FROM disease_alerts ORDER BY created_at DESC`
        );
        res.json(rows);
    } catch (err) {
        console.error("Get disease alerts error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Medicines (Inventory) ------
app.get("/api/vet/medicines", requireAuth, async (req, res) => {
    try {
        const vetId = req.session.user.id;
        const [rows] = await dbPool.query(
            `SELECT id, name, stock, DATE_FORMAT(expiry_date, '%Y-%m-%d') as expiryDate,
             CASE
                WHEN expiry_date < NOW() THEN 'Expired'
                WHEN stock <= 10 THEN 'Low Stock'
                ELSE 'In Stock'
             END as status
             FROM vet_medicines WHERE vet_id = ? ORDER BY name ASC`,
             [vetId]
        );
        res.json(rows);
    } catch (err) {
        console.error("Get medicines error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

app.post("/api/vet/medicines", requireAuth, async (req, res) => {
    try {
        const vetId = req.session.user.id;
        const { name, stock, expiryDate } = req.body;
        if (!name || stock === undefined || !expiryDate) {
            return res.status(400).json({ error: "Missing required fields." });
        }
        
        const [result] = await dbPool.query(
            `INSERT INTO vet_medicines (vet_id, name, stock, expiry_date) VALUES (?, ?, ?, ?)`,
            [vetId, name, stock, expiryDate]
        );
        
        // Calculate status to return
        const isExpired = new Date(expiryDate) < new Date();
        const status = isExpired ? 'Expired' : (stock <= 10 ? 'Low Stock' : 'In Stock');
        
        res.status(201).json({ id: result.insertId, name, stock, expiryDate, status });
    } catch (err) {
        console.error("Add medicine error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Reports (Vaccinations) ------
app.get("/api/vet/reports/vaccinations", requireAuth, async (req, res) => {
    try {
        const vetId = req.session.user.id;
        // Group appointments by month where reason contains 'vaccin'
        const [rows] = await dbPool.query(
            `SELECT DATE_FORMAT(date_time, '%b') as name, COUNT(*) as value
             FROM appointments 
             WHERE vet_id = ? AND LOWER(reason) LIKE '%vaccin%'
               AND date_time >= DATE_SUB(NOW(), INTERVAL 5 MONTH)
             GROUP BY DATE_FORMAT(date_time, '%b'), MONTH(date_time)
             ORDER BY MONTH(date_time)`,
             [vetId]
        );
        
        // If empty, return some placeholder trends for the chart so it's not completely blank
        if (rows.length === 0) {
            return res.json([
                { name: 'Jan', value: 0 }, { name: 'Feb', value: 0 }, 
                { name: 'Mar', value: 0 }, { name: 'Apr', value: 0 }, { name: 'May', value: 0 }
            ]);
        }
        
        res.json(rows);
    } catch (err) {
        console.error("Get reports error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Risk Assessments (Vet View) ------
app.get("/api/vet/risk-assessments", requireAuth, async (req, res) => {
    try {
        // Fetch all risk assessments (could optionally filter by farms this vet manages)
        const [rows] = await dbPool.query(
            `SELECT id, farm_name as farmName, risk_score as score, risk_level as status, DATE_FORMAT(created_at, '%b %d, %Y') as date
             FROM risk_assessments ORDER BY created_at DESC LIMIT 20`
        );
        
        // Compute average score
        const [avgResult] = await dbPool.query(`SELECT AVG(risk_score) as avgScore FROM risk_assessments`);
        const averageScore = avgResult[0].avgScore ? Math.round(avgResult[0].avgScore) : 0;
        
        res.json({ averageScore, assessments: rows });
    } catch (err) {
        console.error("Get vet risk assessments error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ------ Vet Profile Settings ------
app.put("/api/vet/profile", requireAuth, async (req, res) => {
    try {
        const vetId = req.session.user.id;
        const { full_name } = req.body;
        
        if (!full_name) {
            return res.status(400).json({ error: "Full name is required." });
        }
        
        await dbPool.query(`UPDATE veterinarians SET full_name = ? WHERE id = ?`, [full_name, vetId]);
        
        // Update session
        req.session.user.name = full_name;
        
        res.json({ success: true, message: "Profile updated.", user: req.session.user });
    } catch (err) {
        console.error("Update profile error:", err);
        res.status(500).json({ error: "Internal server error." });
    }
});

// ============================================
// AI Chatbot Routes
// ============================================

app.post("/api/chat", async (req, res) => {
    try {
        const { message, language = "en", userId, farmContext } = req.body;
        
        if (!req.session.user || req.session.user.role !== "farmer") {
             return res.status(401).json({ error: "Unauthorized access to chat." });
        }

        const currentUserId = req.session.user.id;
        
        // Build the system prompt
        let prompt = `You are an AI Veterinary and Farm Biosecurity Assistant for Farm Shield.
You help livestock farmers with: poultry, pig farming, cattle, goat, sheep, biosecurity, vaccination, antibiotic usage, disease prevention, farm hygiene, nutrition, animal housing, milk/egg production, and government livestock schemes.

Current farmer context:
`;
        if (farmContext) {
            prompt += `- Farm: ${farmContext.farmName || "Unknown"}
- Animals: ${farmContext.animalType || "Unknown"} (${farmContext.animalCount || 0} animals)
- Latest Risk Score: ${farmContext.latestRiskAssessment || "None"}
- Active Antibiotics: ${farmContext.currentAntibiotics || "None"}\n`;
        }
        
        prompt += `
Rules:
- If the question is unrelated to agriculture, politely respond: "I am a farm assistant and can only answer questions related to livestock farming and biosecurity."
- Never prescribe restricted antibiotics without advising consultation with a licensed veterinarian.
- If symptoms indicate an emergency, advise immediate veterinary consultation.
- Respond in ${language}. Use emojis and formatting.

User's Question:
${message}`;

        // Call Gemini
        const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" }); // Using a standard available model
        const result = await model.generateContent(prompt);
        const answer = result.response.text();
        
        // Save to database
        await dbPool.query(
            "INSERT INTO chat_history (user_id, question, answer) VALUES (?, ?, ?)",
            [currentUserId, message, answer]
        );

        res.json({ success: true, answer });
    } catch (error) {
        console.error("Chat API error:", error);
        res.status(500).json({ success: false, error: "Failed to generate AI response." });
    }
});

app.get("/api/chat/history", async (req, res) => {
    try {
        if (!req.session.user || req.session.user.role !== "farmer") {
             return res.status(401).json({ error: "Unauthorized" });
        }
        const currentUserId = req.session.user.id;
        const [rows] = await dbPool.query(
            "SELECT * FROM chat_history WHERE user_id = ? ORDER BY created_at ASC LIMIT 50",
            [currentUserId]
        );
        res.json({ success: true, history: rows });
    } catch (error) {
        console.error("Fetch history error:", error);
        res.status(500).json({ success: false, error: "Failed to fetch chat history." });
    }
});

app.delete("/api/chat/history", async (req, res) => {
    try {
        if (!req.session.user || req.session.user.role !== "farmer") {
             return res.status(401).json({ error: "Unauthorized" });
        }
        const currentUserId = req.session.user.id;
        await dbPool.query("DELETE FROM chat_history WHERE user_id = ?", [currentUserId]);
        res.json({ success: true });
    } catch (error) {
        console.error("Delete history error:", error);
        res.status(500).json({ success: false, error: "Failed to clear history." });
    }
});

// ============================================
// Start Server
// ============================================
const PORT = process.env.PORT || 8011;
app.listen(PORT, () => {
    console.log(`🚀 Idea Forge server running on http://localhost:${PORT}`);
});