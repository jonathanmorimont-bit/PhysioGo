/*
PhysioGo - Prototype v2 avec navigation
Implémentation :
- Programmes adaptatifs (questionnaire post-séance)
- Gamification (badges + points)
- Journal douleur + graphe
- Intégration wearables (mock)
- Programmes pathologies chroniques
- Nouveau branding (vert d’eau + bordeaux)
- Nouveau logo (silhouette mouvement stylisée)
- Barre de navigation globale
*/

import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

// ------------------ CONFIG ------------------
const BRAND_COLORS = {
  primary: 'bg-teal-400',
  secondary: 'bg-rose-900', // bordeaux
  accent: 'text-teal-400',
  light: 'bg-gray-50',
  darkText: 'text-gray-800',
};

const PAGES = {
  LANDING: 'landing',
  LIBRARY: 'library',
  SESSION: 'session',
  TRACKING: 'tracking',
  GAMIFICATION: 'gamification',
};

// ------------------ COMPONENTS ------------------
function Logo() {
  return (
    <div className="flex items-center gap-2 font-bold text-xl">
      <div className={`${BRAND_COLORS.primary} text-white px-2 py-1 rounded`}>🏃‍♂️</div>
      <span>PhysioGo</span>
    </div>
  );
}

function NavBar({ navTo }) {
  return (
    <div className="flex justify-center gap-4 bg-white shadow py-3 mb-6 sticky top-0 z-10">
      <button onClick={() => navTo(PAGES.LANDING)}>Accueil</button>
      <button onClick={() => navTo(PAGES.LIBRARY)}>Bibliothèque</button>
      <button onClick={() => navTo(PAGES.SESSION)}>Séance adaptative</button>
      <button onClick={() => navTo(PAGES.TRACKING)}>Suivi douleur</button>
      <button onClick={() => navTo(PAGES.GAMIFICATION)}>Gamification</button>
    </div>
  );
}

function Landing({ navTo }) {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <header className="flex items-center justify-between mb-8">
        <Logo />
        <nav className="flex gap-3">
          <button className="px-4 py-2" onClick={() => navTo(PAGES.LIBRARY)}>Bibliothèque</button>
          <button className="px-4 py-2" onClick={() => navTo(PAGES.SESSION)}>Commencer séance</button>
          <button className="px-4 py-2" onClick={() => navTo(PAGES.TRACKING)}>Suivi douleur</button>
          <button className="px-4 py-2" onClick={() => navTo(PAGES.GAMIFICATION)}>Badges</button>
        </nav>
      </header>

      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-semibold mb-3">Une solution innovante pour kinés et sportifs</h2>
          <ul className="list-disc ml-5 text-gray-700">
            <li>Programmes adaptatifs basés sur ton feedback.</li>
            <li>Badges et défis pour rester motivé.</li>
            <li>Journal douleur et progression visuelle.</li>
            <li>Connexion possible avec ta montre connectée.</li>
            <li>Modules spécifiques : arthrose, post-op, mal de dos chronique…</li>
          </ul>
        </div>
        <div className="bg-white rounded shadow p-6">
          <h3 className="font-semibold mb-2">Nouveauté</h3>
          <p className="text-sm text-gray-600">Découvrez l’approche PhysioGo : rééducation intelligente et motivation intégrée.</p>
          <button className={`${BRAND_COLORS.primary} text-white mt-4 px-3 py-2 rounded`}>Essayer gratuitement</button>
        </div>
      </section>
    </div>
  );
}

function AdaptiveSession({ onFinish }) {
  const [feedback, setFeedback] = useState({ douleur: 0, fatigue: 0, difficulte: 0 });

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Feedback post-séance</h2>
      {['douleur', 'fatigue', 'difficulte'].map((q) => (
        <div key={q} className="mb-3">
          <label className="block capitalize">{q}</label>
          <input type="range" min="0" max="10" value={feedback[q]} onChange={e => setFeedback({...feedback, [q]: e.target.value})} className="w-full"/>
          <span>{feedback[q]}</span>
        </div>
      ))}
      <button className={`${BRAND_COLORS.primary} text-white px-4 py-2 rounded`} onClick={() => onFinish(feedback)}>Enregistrer</button>
    </div>
  );
}

function PainTracking() {
  const [data, setData] = useState([3, 5, 4, 2, 1]);

  const chartData = {
    labels: ['J1','J2','J3','J4','J5'],
    datasets: [{
      label: 'Douleur (EVA)',
      data,
      borderColor: 'teal',
    }]
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Suivi douleur</h2>
      <Line data={chartData} />
    </div>
  );
}

function Gamification() {
  const badges = [
    { id: 1, title: "3 séances validées", icon: "🏅" },
    { id: 2, title: "1 semaine sans manquer", icon: "🔥" },
    { id: 3, title: "Progression continue", icon: "📈" },
  ];

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Tes badges</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {badges.map(b => (
          <div key={b.id} className="border rounded p-4 flex flex-col items-center">
            <span className="text-4xl mb-2">{b.icon}</span>
            <p>{b.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Library() {
  const categories = ["Bras", "Jambes", "Épaule", "Dos", "Pathologies chroniques"];
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">Bibliothèque d’exercices</h2>
      <div className="flex gap-2 mb-4">
        {categories.map(c => <button key={c} className="px-3 py-1 border rounded">{c}</button>)}
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-3 rounded shadow">
          <video controls className="w-full h-40 object-cover rounded mb-2">
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          </video>
          <div className="font-semibold">Exercice de cheville</div>
        </div>
        <div className="bg-white p-3 rounded shadow">
          <img src="https://via.placeholder.com/300x200?text=Arthrose+Hanche" alt="arthrose hanche" className="w-full rounded mb-2" />
          <div className="font-semibold">Programme Arthrose hanche</div>
        </div>
      </div>
    </div>
  );
}

// ------------------ APP PRINCIPALE ------------------
function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.LANDING);
  const [lastFeedback, setLastFeedback] = useState(null);

  const renderPage = () => {
    switch(currentPage) {
      case PAGES.LANDING: return <Landing navTo={setCurrentPage} />;
      case PAGES.LIBRARY: return <Library />;
      case PAGES.SESSION: return <AdaptiveSession onFinish={(f) => {setLastFeedback(f); setCurrentPage(PAGES.TRACKING)}} />;
      case PAGES.TRACKING: return <PainTracking />;
      case PAGES.GAMIFICATION: return <Gamification />;
      default: return <Landing navTo={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar navTo={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

// ------------------ RENDER ------------------
const root = createRoot(document.getElementById('root'));
root.render(<App />);
