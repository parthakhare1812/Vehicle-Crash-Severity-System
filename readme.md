Smart Road Safety AI Platform 🚦🧠

An enterprise-grade AI-powered transportation monitoring and emergency response platform built using React, FastAPI, MongoDB, WebSockets, and Computer Vision.

The platform provides:

Realtime vehicle monitoring
AI-powered emergency detection
Computer vision analytics
Live dashboard monitoring
WebSocket realtime alerts
Enterprise fleet intelligence
Smart city analytics
Voice emergency alerts
MongoDB cloud analytics
🚀 Features
✅ Enterprise Dashboard
AI monitoring center
Realtime metrics
Risk scoring
Live websocket updates
AI confidence analytics
Video upload workflow
Voice alerts
Realtime notifications
✅ Analytics Intelligence Center
Realtime charts
Severity analytics
Incident trends
AI risk monitoring
Realtime activity feed
MongoDB analytics
Export reports
✅ Emergency Command Center
Live emergency feed
AI threat detection
Dispatch system
Voice emergency alerts
Emergency response monitoring
Threat analytics
WebSocket alerts
✅ Fleet Intelligence System
Vehicle monitoring
AI risk scoring
Fleet tracking
Vehicle analytics
Smart monitoring
Realtime vehicle feed
✅ Enterprise Landing Page
Premium SaaS UI
Smart city presentation
AI platform showcase
Animated enterprise design
✅ Enterprise Authentication
JWT login system
Secure authentication
Enterprise login portal
Protected routes
🛠 Tech Stack
Frontend
React.js
Vite
Tailwind CSS
Framer Motion
Axios
Recharts
React Router
React Hot Toast
Lucide React
Backend
FastAPI
Uvicorn
MongoDB Atlas
PyMongo
JWT Authentication
WebSockets
OpenCV
YOLO / AI Models
📂 Project Structure
vehicle-crash-severity-system/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── database/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── websocket/
│   │   └── utils/
│   │
│   ├── uploads/
│   ├── main.py
│   └── requirements.txt
│
└── README.md
⚙️ Installation Guide
1️⃣ Clone Project
git clone <your-repo-link>
cd vehicle-crash-severity-system
2️⃣ Backend Setup
Navigate to backend
cd backend
Create virtual environment
python -m venv venv
Activate virtual environment
Windows
venv\Scripts\activate
Mac/Linux
source venv/bin/activate
Install dependencies
pip install -r requirements.txt
3️⃣ MongoDB Setup

Create a .env file inside:

backend/app/config/

Add:

MONGO_URI=YOUR_MONGODB_ATLAS_URL

DATABASE_NAME=smart_road_safety

SECRET_KEY=your_super_secret_key

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=1440
4️⃣ Start Backend

Inside backend folder:

uvicorn main:app --reload

Backend runs on:

http://127.0.0.1:8000
5️⃣ Frontend Setup

Open new terminal:

cd frontend
Install dependencies
npm install
Install required packages
npm install axios react-router-dom recharts framer-motion react-hot-toast lucide-react socket.io-client
6️⃣ Start Frontend
npm run dev

Frontend runs on:

http://localhost:5173
🔐 Login Flow
Open frontend
Go to Login Page
Enter credentials
JWT token stored in localStorage
Access enterprise dashboard
🌐 API Endpoints
Auth
/api/auth/login
/api/auth/register
Analytics
/api/analytics/dashboard
/api/analytics/system-overview
Upload
/api/upload/video
Alerts
/alerts/all
Vehicles
/api/vehicles/all
📡 WebSocket

Realtime communication endpoint:

ws://127.0.0.1:8000/ws

Used for:

Emergency alerts
Vehicle monitoring
Live dashboard updates
Realtime AI notifications
🧠 AI Features
Driver drowsiness detection
Vehicle risk analysis
Emergency severity prediction
AI confidence monitoring
Computer vision analytics
Smart transportation intelligence
🔥 Enterprise Features

✅ MongoDB Atlas
✅ JWT Security
✅ WebSockets
✅ AI Monitoring
✅ Voice Alerts
✅ Smart Dashboard
✅ Fleet Intelligence
✅ Emergency Command Center
✅ Realtime Analytics
✅ Enterprise SaaS UI

🚀 Future Upgrades
CCTV live streaming
Multi-camera AI monitoring
AI heatmaps
Docker deployment
Kubernetes deployment
Cloud hosting
Role-based authentication
AI processed video download
Smart city map integration
👨‍💻 Developed By
Partha Khare

CSE Core — VIT Bhopal University

Enterprise AI Transportation Monitoring Platform Project

⭐ Final Note

This project is designed as an:

Enterprise-Level AI Smart Transportation & Emergency Monitoring System

combining:

Artificial Intelligence
Realtime Systems
Computer Vision
Cloud Analytics
Enterprise Frontend Engineering
Emergency Response Infrastructure

into one unified intelligent platform.