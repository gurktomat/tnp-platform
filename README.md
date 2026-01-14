# TNP Platform (Modern Scaffold)

Stack
- Backend: Django + DRF + CORS (dev server: :8000)
- Frontend: React + Vite + TypeScript + Tailwind + DaisyUI (dev: :5173, preview build: :4173)

Dev quickstart
1) Backend
   cd backend
   python manage.py runserver 0.0.0.0:8000
   Health: http://localhost:8000/api/health/

2) Frontend (dev)
   cd frontend
   npm install
   npm run dev
   Open: http://localhost:5173

3) Frontend (production preview)
   cd frontend
   npm run build
   npm run preview -- --host 0.0.0.0 --port 4173

Notes
- Vite preview configured to allow external hosts for tunnels.
- Serve frontend/dist on any static host; run Django behind a WSGI server for production.
