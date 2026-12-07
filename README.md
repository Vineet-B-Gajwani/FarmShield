# Farm Shield

**Digital Farm Management & Biosecurity Platform** empowering livestock farmers and veterinarians with tools to track antibiotic usage, assess farm biosecurity risks, monitor regional disease alerts, manage livestock patients/appointments, and get multilingual AI veterinary & biosecurity guidance.

---

## Features

### Farmer Portal (`/dashboard/farmer`)
- **Dashboard & Activity Log**: Overview of farm livestock, recent activities, risk status, and active antibiotic logs.
- **Biosecurity Risk Assessment**: Interactive checklist covering water quality, feed protection, shed cleaning, quarantine protocol, sick animal isolation, vaccination status, and pest control—automatically calculating a `risk_score`, `risk_level` (`Low Risk`, `Medium Risk`, `High Risk`), and recommendations.
- **Antibiotic Monitoring**: Track administered medicines, animal IDs, dosages, frequencies, start/end dates, withdrawal periods, prescribing veterinarians, batch numbers, and compliance statuses (`Active`, `Completed`, `Overdue`).
- **Multilingual AI Vet & Biosecurity Chatbot**: Powered by Google Gemini (`gemini-3.5-flash`) with farm-specific context injection (animal count/type, latest risk assessment, active antibiotics), voice input/output (speech recognition & text-to-speech), persistent chat history, and support for 6 languages:
  - English (`en`)
  - Hindi (`hi`)
  - Kannada (`kn`)
  - Tamil (`ta`)
  - Telugu (`te`)
  - Marathi (`mr`)
- **Notifications & Profile**: Stay updated on alerts and manage farmer & farm location details.

### Veterinarian Portal (`/dashboard/vet`)
- **Dashboard Overview**: Summary metrics across patient animals, upcoming appointments, medicine inventory, and disease alerts.
- **Patients & Appointments**: Manage livestock/pet patient records (`pets`) and schedule/track veterinary appointments (`appointments`).
- **Medicine Inventory Tracker**: Monitor medicine stock quantities and expiration dates (`vet_medicines`).
- **Disease Alerts**: View regional disease outbreak alerts with severity levels (`high`, `medium`, `low`).
- **Risk Assessments & Vaccination Reports**: Review farm biosecurity risk assessments and vaccination compliance reports.
- **Vet Settings**: Manage veterinarian registration number, hospital name, specialization, and experience.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router v7, Axios, Framer Motion, Recharts, React Hook Form, Zod, Lucide React, React Icons, React Hot Toast |
| **Backend** | Node.js, Express 5, `express-session`, `bcrypt`, `cors`, `dotenv`, `@google/generative-ai` |
| **Database** | MySQL (`mysql2`) |

---

## Project Structure

```text
rc_hacks/
├── backend/
│   ├── db.sql              # MySQL schema & default disease alerts
│   ├── seed_vet_data.sql   # Sample seed data for pets, appointments, assessments, logs & medicines
│   ├── server.js           # Express API server & Gemini AI chat integration
│   ├── test_gemini.js      # Gemini API test script
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI and farm dashboard components
│   │   ├── contexts/       # AuthContext & ThemeContext (light/dark mode)
│   │   ├── hooks/          # Speech recognition & text-to-speech hooks
│   │   ├── layouts/        # Farmer & Vet dashboard layouts
│   │   ├── pages/          # Landing, Auth, Farmer portal, and Vet portal pages
│   │   ├── routes/         # ProtectedRoute, GuestRoute, AppRouter
│   │   └── services/       # API service modules
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **MySQL** Server
- **Google Gemini API Key**

### 1. Database Setup
Create the `idea_forge` database and tables by running `backend/db.sql`:

```bash
mysql -u root -p < backend/db.sql
```

*(Optional)* After creating a farmer (ID `1`) and veterinarian (ID `1`), you can load sample data with:

```bash
mysql -u root -p < backend/seed_vet_data.sql
```

### 2. Backend Setup
Navigate to `backend/`, install dependencies, and create a `.env` file:

```bash
cd backend
npm install
```

Create `backend/.env` with the following variables:

```env
PORT=8011
SECRET_KEY=your_session_secret_key
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=idea_forge
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend server:

```bash
node server.js
```

The API server runs at `http://localhost:8011`.

### 3. Frontend Setup
Open a new terminal, navigate to `frontend/`, install dependencies, and start the Vite dev server:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` (or `5174`), both of which are allowed in the backend CORS configuration.

---

## API Overview

- **Auth**: `POST /api/auth/signup/farmer`, `POST /api/auth/signup/veterinarian`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- **Farmer**:
  - `GET / PUT /api/farmer/profile`, `PUT /api/farmer/password`
  - `GET /api/farmer/dashboard`
  - `GET / POST / DELETE /api/farmer/risk-assessments`
  - `GET / POST / PUT / DELETE /api/farmer/antibiotics`
- **Veterinarian**:
  - `GET /api/vet/dashboard`, `PUT /api/vet/profile`
  - `GET / POST /api/vet/pets`
  - `GET / POST / DELETE /api/vet/appointments`
  - `GET /api/vet/disease-alerts`, `GET / POST /api/vet/medicines`
  - `GET /api/vet/reports/vaccinations`, `GET /api/vet/risk-assessments`
  - `GET /api/vets`, `GET /api/vets/:id`
- **AI Chatbot**: `POST /api/chat`, `GET / DELETE /api/chat/history`
