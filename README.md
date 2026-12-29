# Campus Lost and Found Portal

Full Stack Development MT2 project using React (Vite), Express, MongoDB and Mongoose.

## Structure

- `frontend/` - React application
- `backend/` - Express REST API
- `render.yaml` - Render Blueprint for backend and frontend deployment

## Local setup

1. Create `backend/.env` from `backend/.env.example`.
2. Set `MONGO_URI` to a MongoDB Atlas/local connection string.
3. Run `cd backend && npm install && npm run dev`.
4. Create `frontend/.env` from `frontend/.env.example`.
5. Set `VITE_API_URL=http://localhost:5000`.
6. Run `cd frontend && npm install && npm run dev`.

The backend forces database name `CampusLostFoundDB`. Collection name is `items`.

## APIs

- `POST /api/items` - create report
- `GET /api/items` - all reports
- `GET /api/items/:id` - report details
- `PUT /api/items/:id` - update details/status
- `DELETE /api/items/:id` - delete report
- `GET /api/dashboard` - dashboard statistics

## GitHub

Initialize Git in project root, add/commit frontend and backend, then push repository named `fsd3-mt2`. Never commit `.env`, `node_modules`, credentials or secrets.

## Render deployment

Push the project to GitHub, create a Render Blueprint from `render.yaml`, add the MongoDB URI as the protected `MONGO_URI` value, and deploy. Set frontend `VITE_API_URL` to the deployed backend URL if Blueprint host derivation does not produce a complete URL.
