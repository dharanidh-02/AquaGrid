# AquaGrid AI - Intelligent Water Stress Prediction & Resource Optimization Platform

AquaGrid AI is an AI-powered smart water analytics system used for smart cities, industries, campuses, and residential complexes.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **AI Layer**: Python (scikit-learn, Flask)

## Features
- **Authentication**: JWT-based secure login with Role-Based Access Control (RBAC).
- **Zone Management**: Track water levels, capacity, and population for different zones.
- **Water Usage Logging**: Record daily water consumption and supply.
- **AI Analytics**:
  - **Demand Forecasting**: Predict water usage for the next 7 days.
  - **Anomaly Detection**: Detect leaks and abnormal usage patterns.
- **Stress & Risk Analysis**: Calculate water stress scores based on supply/demand.

## Setup Instructions

### Prerequisites
- Node.js & npm
- Python 3.x & pip
- MongoDB (Running locally or cloud URI)

### 1. Clone & Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

**AI Service:**
```bash
cd server/scripts
pip install -r requirements.txt
```

### 2. Configuration
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/aquagrid
JWT_SECRET=your_secret_key
```

### 3. Run the Application

**Start Backend:**
```bash
cd server
npm start
```

**Start AI Service:**
```bash
cd server/scripts
python ai_service.py
```

**Start Frontend:**
```bash
cd client
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## API Documentation

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Zones
- `GET /api/zones` - Get all zones
- `POST /api/zones` - Create a new zone
- `PUT /api/zones/:id` - Update zone details
- `DELETE /api/zones/:id` - Delete a zone

### AI
- `POST /api/predict-demand` - Get demand forecast
- `POST /api/detect-anomaly` - Check for usage anomalies

## Folder Structure
- `client/` - React frontend code
- `server/` - Express backend code
  - `controllers/` - Request handlers
  - `models/` - Mongoose schemas
  - `routes/` - API route definitions
  - `scripts/` - Python AI service

## Troubleshooting

### Common Issues

**1. "npm" or "node" not recognized**
- Is Node.js installed? Run `node -v` to check.
- If installed, ensure the installation path is added to your system's `PATH` environment variable.
- Restart your terminal after installation.

**2. "python" or "pip" not recognized**
- Is Python installed? Run `python --version` to check.
- Ensure "Add Python to PATH" was checked during installation.
- You may need to use `python3` instead of `python` on some systems.

**3. MongoDB Connection Error**
- Ensure MongoDB is running locally.
- Check if `MONGO_URI` in `.env` matches your local instance.

