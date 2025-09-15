PhysioGo - Fullstack Demo (React frontend + Express backend)
-----------------------------------------------------------
What is inside:
- client/: React single-page app (demo UI, navigation, adaptive session, tracking, gamification)
- server/: Express API (mock endpoints: /api/status, /api/feedback, /api/badges)

Quick start (local)
-------------------
You need Node.js and npm installed.

1) Install server dependencies:
   cd server
   npm install

2) Install client dependencies:
   cd ../client
   npm install

3) Run server:
   cd ../server
   npm start
   (server runs on http://localhost:4000)

4) Run client (in another terminal):
   cd client
   npm start
   (client runs on http://localhost:3000)

Notes:
- The server stores feedback into server/data/feedback.json (simple file storage for demo).
- This is a demo prototype to be deployed later (Vercel/Heroku). See server/README for API details.
