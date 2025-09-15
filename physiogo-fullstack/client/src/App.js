import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';

const PAGES = { LANDING:'landing', LIBRARY:'library', SESSION:'session', TRACKING:'tracking', GAMIFICATION:'gamification' };

function Logo(){
  return <div className='brand'><div className='logo-badge'>🏃</div><div>PhysioGo</div></div>
}

function NavBar({navTo}){
  return <div className='nav'>
    <button onClick={()=>navTo(PAGES.LANDING)}>Accueil</button>
    <button onClick={()=>navTo(PAGES.LIBRARY)}>Bibliothèque</button>
    <button onClick={()=>navTo(PAGES.SESSION)}>Séance adaptative</button>
    <button onClick={()=>navTo(PAGES.TRACKING)}>Suivi douleur</button>
    <button onClick={()=>navTo(PAGES.GAMIFICATION)}>Badges</button>
  </div>
}

function Landing({navTo}){
  return <div className='container'>
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
      <Logo />
      <div>
        <button className='secondary' style={{marginRight:8}} onClick={()=>navTo(PAGES.LIBRARY)}>Bibliothèque</button>
        <button className='primary' onClick={()=>navTo(PAGES.SESSION)}>Commencer</button>
      </div>
    </header>

    <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:20}}>
      <div>
        <h2>Rééducation intelligente pour kinés et sportifs</h2>
        <ul className='small'>
          <li>Programmes adaptatifs selon ton feedback</li>
          <li>Badges et défis pour rester motivé</li>
          <li>Journal douleur & suivi visuel</li>
          <li>Simulation de connexion à une montre</li>
        </ul>
      </div>
      <div className='card'>
        <h3>Essayer gratuitement</h3>
        <p className='small'>Prototype démo. Explore les pages via la navigation.</p>
        <button className='primary' onClick={()=>navTo(PAGES.SESSION)}>Tester séance</button>
      </div>
    </div>
  </div>
}

function Library(){
  const items = [
    {id:'a1', title:'Étirement mollet', type:'image', src:'https://via.placeholder.com/600x360?text=Étirement+mollet'},
    {id:'a2', title:'Montée sur pointe excentrique', type:'video', src:'https://www.w3schools.com/html/mov_bbb.mp4'},
    {id:'a3', title:'Mobilisation hanche', type:'image', src:'https://via.placeholder.com/600x360?text=Hanche'},
  ];
  return <div className='container'>
    <h2>Bibliothèque</h2>
    <div className='grid'>
      {items.map(i=>(
        <div className='card' key={i.id}>
          {i.type==='video' ? <video controls src={i.src}/> : <img src={i.src} alt={i.title}/>}
          <h4>{i.title}</h4>
          <p className='small'>Tags: renforcement • mobilité</p>
        </div>
      ))}
    </div>
  </div>
}

function AdaptiveSession({onFinish}){
  const [douleur,setDouleur] = useState(3);
  const [fatigue,setFatigue] = useState(2);
  const [difficulte,setDifficulte] = useState(2);
  const [note,setNote] = useState('');

  const submit = async ()=>{
    try{
      await axios.post('/api/feedback',{douleur, fatigue, difficulte, note});
      onFinish && onFinish();
    }catch(e){
      alert('Impossible d’envoyer le feedback au server. Assure-toi que le server tourne (port 4000).');
    }
  };

  return <div className='container'>
    <h2>Séance adaptative - Feedback</h2>
    <div className='card'>
      <label>Douleur: <strong>{douleur}</strong></label>
      <input className='range' type='range' min='0' max='10' value={douleur} onChange={e=>setDouleur(Number(e.target.value))}/>
      <label>Fatigue: <strong>{fatigue}</strong></label>
      <input className='range' type='range' min='0' max='10' value={fatigue} onChange={e=>setFatigue(Number(e.target.value))}/>
      <label>Difficulté: <strong>{difficulte}</strong></label>
      <input className='range' type='range' min='0' max='10' value={difficulte} onChange={e=>setDifficulte(Number(e.target.value))}/>
      <label>Note (optionnel):</label>
      <textarea style={{width:'100%',height:80}} value={note} onChange={e=>setNote(e.target.value)} />
      <div style={{display:'flex',gap:8,marginTop:12}}>
        <button className='primary' onClick={submit}>Envoyer feedback</button>
        <button onClick={onFinish}>Ignorer</button>
      </div>
    </div>
  </div>
}

function PainTracking(){
  const [series,setSeries] = useState([]);
  useEffect(()=>{ axios.get('/api/feedback').then(r=>{ const arr=r.data || []; setSeries(arr.map(x=>x.douleur)); }).catch(()=>{}); },[]);
  const chart = { labels: series.map((_,i)=>'J'+(i+1)), datasets:[{label:'Douleur', data:series, borderColor:'#6ed3c0'}] };
  return <div className='container'>
    <h2>Suivi douleur</h2>
    <div className='card'>
      <Line data={chart}/>
    </div>
  </div>
}

function Gamification(){
  const [badges,setBadges] = useState([]);
  useEffect(()=>{ axios.get('/api/badges').then(r=>setBadges(r.data)).catch(()=>{}); },[]);
  return <div className='container'>
    <h2>Badges & motivation</h2>
    <div className='grid'>
      {badges.map(b=>(
        <div className='badge' key={b.id}>
          <div style={{fontSize:40}}>{b.icon}</div>
          <div>{b.title}</div>
        </div>
      ))}
    </div>
  </div>
}

export default function App(){
  const [page,setPage] = useState(PAGES.LANDING);
  const handleFinish = ()=> setPage(PAGES.TRACKING);
  return <>
    <NavBar navTo={setPage} />
    {page===PAGES.LANDING && <Landing navTo={setPage} />}
    {page===PAGES.LIBRARY && <Library />}
    {page===PAGES.SESSION && <AdaptiveSession onFinish={handleFinish} />}
    {page===PAGES.TRACKING && <PainTracking />}
    {page===PAGES.GAMIFICATION && <Gamification />}
  </>;
}
