# Campus Lost and Found Portal

A Full Stack Development MT2 project built using React (Vite), Node.js, Express.js, MongoDB and Mongoose.

The Campus Lost and Found Portal helps students report lost and found items, view item details, update reports and manage item statuses through a web-based application.

## Live Demo

**Frontend (Live Website):**

https://fsd3-mt2-frontend-np35.onrender.com

**Backend (Live API):**

https://fsd3-mt2-backend-3j35.onrender.com

**Backend Health Check:**

https://fsd3-mt2-backend-3j35.onrender.com/api/health

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas
- Mongoose

### Deployment and Tools
- Git and GitHub
- Render
- Visual Studio Code
- Postman

## Project Structure

```text
fsd3-mt2/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── app.js / server.js
│   └── package.json
│
├── render.yaml
└── README.md
```

## Features

- Report lost items.
- Report found items.
- View all reported items.
- View individual item details.
- Update item information and status.
- Delete item reports.
- Dashboard statistics.
- MongoDB database integration.
- REST API-based communication between frontend and backend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/items` | Create a new report |
| GET | `/api/items` | Get all reports |
| GET | `/api/items/:id` | Get report details |
| PUT | `/api/items/:id` | Update report details/status |
| DELETE | `/api/items/:id` | Delete a report |
| GET | `/api/dashboard` | Get dashboard statistics |
| GET | `/api/health` | Check backend health |

## Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/anubhavgoyal0503-ctrl/fsd3-mt2.git
cd fsd3-mt2
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example`.

Add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

Backend runs locally at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`.

Add:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs locally at the Vite URL shown in the terminal, usually:

`http://localhost:5173`

## Database Configuration

- Database: `CampusLostFoundDB`
- Collection: `items`
- Database: MongoDB Atlas
- ODM: Mongoose

The backend uses the configured MongoDB database name `CampusLostFoundDB`.

## Render Deployment

The project is deployed using Render.

### Backend Deployment

- Service Type: Web Service
- Runtime: Node.js
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Database: MongoDB Atlas

### Frontend Deployment

- Service Type: Static Site
- Framework: React (Vite)
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

### Environment Variables

**Backend:**

```env
MONGO_URI=your_mongodb_atlas_connection_string
```

**Frontend:**

```env
VITE_API_URL=https://fsd3-mt2-backend-3j35.onrender.com
```

Never upload `.env` files, database passwords, API keys or other secrets to GitHub.

## GitHub Repository

Repository:

https://github.com/anubhavgoyal0503-ctrl/fsd3-mt2

## Important Notes

- Make sure MongoDB Atlas allows connections from the deployed backend.
- Keep database credentials private.
- Do not commit `node_modules` or `.env` files.
- The free Render instance may take some time to respond after inactivity.

## Author

Full Stack Development MT2 Project

**Project Name:** Campus Lost and Found Portal

**Repository:** `fsd3-mt2`