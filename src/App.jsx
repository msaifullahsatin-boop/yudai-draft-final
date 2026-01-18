import React, { useState, useEffect, useMemo } from 'react';
import { Search, Shield, Sword, Users, RefreshCw, Info, X, ChevronRight, Ban, Trophy, Target, FileText, CheckCircle, ThumbsUp, ThumbsDown, Sparkles, Loader2, Bot } from 'lucide-react';

// --- DATA HERO & META TERKINI ---
const HERO_DATA = [
  // --- TANKS/ROAMERS ---
  { id: 'tigreal', name: 'Tigreal', role: 'Tank', lanes: ['Roam'], tier: 'A', strongAgainst: ['rafaela', 'estes'], weakAgainst: ['diggie', 'valir'], desc: "Set-up tank klasik, kuat untuk teamfight area." },
  { id: 'khufra', name: 'Khufra', role: 'Tank', lanes: ['Roam'], tier: 'S', strongAgainst: ['fanny', 'ling', 'lancelot', 'wanwan', 'joy'], weakAgainst: ['valir', 'franco'], desc: "Counter utama hero dash/assassin." },
  { id: 'minotaur', name: 'Minotaur', role: 'Tank', lanes: ['Roam', 'Jungle'], tier: 'S', strongAgainst: ['yin', 'saber'], weakAgainst: ['diggie', 'valentina'], desc: "Healer + CC, sangat meta untuk teamfight sustain." },
  { id: 'mathilda', name: 'Mathilda', role: 'Support', lanes: ['Roam', 'Mid'], tier: 'S+', strongAgainst: ['yin', 'saber'], weakAgainst: ['khufra', 'minsitthar'], desc: "Mobiliti percuma untuk pasukan, top ban material." },
  { id: 'angela', name: 'Angela', role: 'Support', lanes: ['Roam'], tier: 'S', strongAgainst: [], weakAgainst: ['baxia'], desc: "Combo global dengan Jungler agresif." },
  { id: 'chip', name: 'Chip', role: 'Support', lanes: ['Roam'], tier: 'S', strongAgainst: ['johnson'], weakAgainst: ['tigreal'], desc: "Portal mobility untuk ganking pantas." },

  // --- FIGHTERS/EXP/FLEX ---
  { id: 'yu_zhong', name: 'Yu Zhong', role: 'Fighter', lanes: ['Exp'], tier: 'S', strongAgainst: ['pharsa', 'yve'], weakAgainst: ['baxia', 'dyrroth'], desc: "Zoning naga untuk kacau backline musuh." },
  { id: 'arlott', name: 'Arlott', role: 'Fighter', lanes: ['Exp', 'Roam'], tier: 'S', strongAgainst: ['fanny', 'joy'], weakAgainst: ['minsitthar', 'phoveus'], desc: "CC berterusan, boleh dimainkan sebagai Tank atau Damage." },
  { id: 'terizla', name: 'Terizla', role: 'Fighter', lanes: ['Exp'], tier: 'S', strongAgainst: ['aldous', 'sun'], weakAgainst: ['valir', 'karrie'], desc: "Sangat tebal, ulti mengikat musuh untuk combo wombo." },
  { id: 'chou', name: 'Chou', role: 'Fighter', lanes: ['Exp', 'Roam'], tier: 'A', strongAgainst: ['lancelot', 'fanny'], weakAgainst: ['minsitthar'], desc: "Pickversatile, boleh pick-off single target." },
  { id: 'paquito', name: 'Paquito', role: 'Fighter', lanes: ['Exp', 'Jungle'], tier: 'S', strongAgainst: ['aldous'], weakAgainst: ['khufra'], desc: "Burst damage tinggi, mobility pantas." },
  { id: 'ruby', name: 'Ruby', role: 'Fighter', lanes: ['Exp', 'Roam', 'Gold'], tier: 'A', strongAgainst: ['fanny'], weakAgainst: ['baxia'], desc: "Lifesteal tinggi dan CC berkali-kali." },
  { id: 'cici', name: 'Cici', role: 'Fighter', lanes: ['Exp', 'Gold'], tier: 'S', strongAgainst: ['terizla'], weakAgainst: ['baxia'], desc: "Kiting fighter, sangat lincah lawan hero melee tebal." },

  // --- ASSASSINS/JUNGLE ---
  { id: 'fanny', name: 'Fanny', role: 'Assassin', lanes: ['Jungle'], tier: 'S', strongAgainst: ['layla', 'eudora', 'gord'], weakAgainst: ['khufra', 'saber', 'minsitthar', 'franco'], desc: "High risk high reward, perlukan blue buff." },
  { id: 'ling', name: 'Ling', role: 'Assassin', lanes: ['Jungle'], tier: 'S', strongAgainst: ['granger', 'pharsa'], weakAgainst: ['khufra', 'minsitthar', 'kaja'], desc: "Split push dan backline access." },
  { id: 'joy', name: 'Joy', role: 'Assassin', lanes: ['Jungle', 'Exp'], tier: 'S', strongAgainst: ['layla'], weakAgainst: ['minsitthar', 'khufra'], desc: "Immune CC, kacau backline dengan muzik." },
  { id: 'nolan', name: 'Nolan', role: 'Assassin', lanes: ['Jungle'], tier: 'S+', strongAgainst: ['layla', 'miya'], weakAgainst: ['khufra'], desc: "Clears speed pantas, anti-CC skill, burst tinggi." },
  { id: 'baxia', name: 'Baxia', role: 'Tank', lanes: ['Jungle', 'Roam'], tier: 'S', strongAgainst: ['estes', 'esmeralda'], weakAgainst: ['karrie'], desc: "Anti-heal berjalan, rotation sangat laju." },
  { id: 'fredrinn', name: 'Fredrinn', role: 'Tank', lanes: ['Jungle', 'Exp'], tier: 'S', strongAgainst: ['yin'], weakAgainst: ['karrie', 'valir'], desc: "Taunt dan damage return, raja objektif neutral (Lord/Turtle)." },

  // --- MAGES/MID ---
  { id: 'valentina', name: 'Valentina', role: 'Mage', lanes: ['Mid'], tier: 'S+', strongAgainst: ['diggie', 'atlas', 'faramis'], weakAgainst: ['baxia'], desc: "Copy ulti musuh, counter kepada setup ulti kuat." },
  { id: 'novaria', name: 'Novaria', role: 'Mage', lanes: ['Mid', 'Roam'], tier: 'S', strongAgainst: ['lesley', 'layla'], weakAgainst: ['lolita', 'joy'], desc: "Vision jarak jauh dan poke damage." },
  { id: 'faramis', name: 'Faramis', role: 'Support', lanes: ['Mid', 'Roam'], tier: 'S', strongAgainst: ['atlas', 'tigreal'], weakAgainst: ['valentina'], desc: "Nyawa tambahan untuk satu team." },
  { id: 'yve', name: 'Yve', role: 'Mage', lanes: ['Mid'], tier: 'A', strongAgainst: ['estes'], weakAgainst: ['yu_zhong', 'kadita'], desc: "Slow area yang besar, zoning midlaner." },
  { id: 'pharsa', name: 'Pharsa', role: 'Mage', lanes: ['Mid'], tier: 'A', strongAgainst: ['estes'], weakAgainst: ['yu_zhong', 'ling'], desc: "Burst area jarak jauh." },
  { id: 'nana', name: 'Nana', role: 'Mage', lanes: ['Mid'], tier: 'A', strongAgainst: ['tigreal'], weakAgainst: ['rafaela'], desc: "Molina sangat mengganggu, burst damage tinggi late game." },

  // --- MARKSMAN/GOLD/FLEX ---
  { id: 'claude', name: 'Claude', role: 'Marksman', lanes: ['Gold'], tier: 'S', strongAgainst: ['alice'], weakAgainst: ['lesley', 'belerick'], desc: "Masuk dan keluar teamfight, ulti AoE." },
  { id: 'brody', name: 'Brody', role: 'Marksman', lanes: ['Gold'], tier: 'S', strongAgainst: ['wanwan', 'fanny'], weakAgainst: ['lolita'], desc: "Burst physical awal game, boleh build defense." },
  { id: 'wanwan', name: 'Wanwan', role: 'Marksman', lanes: ['Gold'], tier: 'S', strongAgainst: ['terizla', 'esmeralda'], weakAgainst: ['phoveus', 'minsitthar', 'khufra'], desc: "Anti-CC, ulti invulnerable." },
  { id: 'karrie', name: 'Karrie', role: 'Marksman', lanes: ['Gold'], tier: 'A', strongAgainst: ['fredrinn', 'barats', 'terizla'], weakAgainst: ['pharsa', 'clint'], desc: "True damage, pembunuh tank." },
  { id: 'harith', name: 'Harith', role: 'Mage', lanes: ['Gold', 'Mid', 'Jungle'], tier: 'S', strongAgainst: ['claude', 'melissa'], weakAgainst: ['khufra', 'esmeralda'], desc: "Mage di Gold lane, kuat lawan MM yang bergantung basic attack." },
  { id: 'ixia', name: 'Ixia', role: 'Marksman', lanes: ['Gold'], tier: 'A', strongAgainst: ['moskov'], weakAgainst: ['claude', 'lolita'], desc: "Ulti jarak jauh untuk teamfight setup." },
  { id: 'bruno', name: 'Bruno', role: 'Marksman', lanes: ['Gold'], tier: 'S', strongAgainst: ['karrie'], weakAgainst: ['belerick'], desc: "Burst crit damage tinggi dari awal." },
  { id: 'lunox', name: 'Lunox', role: 'Mage', lanes: ['Gold', 'Mid', 'Jungle'], tier: 'S', strongAgainst: ['baxia', 'hylos'], weakAgainst: ['lolita'], desc: "Penembus tank magic, immune skill." },
];

const getTierColor = (tier) => {
  if (tier === 'S+') return 'text-purple-400 font-bold';
  if (tier === 'S') return 'text-red-500 font-bold';
  if (tier === 'A') return 'text-orange-500 font-bold';
  return 'text-gray-400';
};

const getRoleBadge = (role) => {
  switch(role) {
    case 'Tank': return 'bg-orange-900/50 text-orange-200 border-orange-700';
    case 'Fighter': return 'bg-red-900/50 text-red-200 border-red-700';
    case 'Assassin': return 'bg-purple-900/50 text-purple-200 border-purple-700';
    case 'Mage': return 'bg-blue-900/50 text-blue-200 border-blue-700';
    case 'Marksman': return 'bg-yellow-900/50 text-yellow-200 border-yellow-700';
    case 'Support': return 'bg-green-900/50 text-green-200 border-green-700';
    default: return 'bg-gray-800 text-gray-400 border-gray-600';
  }
};

export default function MLBB_Draft_System_Yudai() {
  // --- STATE ---
  const [bannedHeroes, setBannedHeroes] = useState(Array(6).fill(null)); 
  const [enemyTeam, setEnemyTeam] = useState(Array(5).fill(null));
  const [myTeam, setMyTeam] = useState(Array(5).fill(null));
  
  // Selection Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [targetSlot, setTargetSlot] = useState({ type: 'ban', index: 0 }); 
  const [searchTerm, setSearchTerm] = useState('');
  
  // Feedback & AI State
  const [showFeedback, setShowFeedback] = useState(false);
  const [gameResult, setGameResult] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiError, setAiError] = useState(null);

  // --- GEMINI API INTEGRATION ---
  const callGeminiCoach = async () => {
    setIsLoadingAI(true);
    setAiError(null);
    setAiAnalysis(null);

    // Construct Prompt
    const bans = bannedHeroes.map(h => h ? h.name : '-').join(', ');
    const enemies = enemyTeam.map(h => h ? h.name : '(Empty)').join(', ');
    const allies = myTeam.map(h => h ? h.name : '(Empty)').join(', ');

    const prompt = `
      Anda adalah coach profesional Mobile Legends (MLBB) untuk sistem YUDAI.
      Analisis situasi draft berikut:
      
      Banned Heroes: ${bans}
      Enemy Team: ${enemies}
      My Team: ${allies}

      Sila berikan analisis ringkas dan padat dalam Bahasa Melayu:
      1. **Kekuatan Draft Kita**: Apa combo atau kelebihan utama?
      2. **Ancaman Utama**: Siapa hero musuh paling bahaya dan cara counter.
      3. **Cadangan Hero/Item**: Jika draft belum siap, cadangkan hero. Jika siap, cadangkan item wajib (cth: Sea Halberd untuk lawan Estes).
      4. **Win Condition**: Macam mana cara nak menang game ni (Early aggression vs Late game scaling)?
      
      Jawab dalam format bullet points yang mudah dibaca pemain.
    `;

    try {
      const apiKey = ""; // API Key handled by environment
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      );

      if (!response.ok) {
        throw new Error('Gagal menghubungi AI Coach');
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, AI tidak dapat memberikan respon.";
      setAiAnalysis(text);
    } catch (error) {
      console.error(error);
      setAiError("Ralat sambungan AI. Sila cuba lagi.");
    } finally {
      setIsLoadingAI(false);
    }
  };

  // --- LOGIC: RECOMMENDATION ENGINE ---
  const recommendations = useMemo(() => {
    const unavailableIds = [
      ...bannedHeroes.filter(Boolean).map(h => h.id),
      ...enemyTeam.filter(Boolean).map(h => h.id),
      ...myTeam.filter(Boolean).map(h => h.id)
    ];

    let scores = HERO_DATA.filter(h => !unavailableIds.includes(h.id)).map(hero => {
      let score = 0;
      let reasons = [];

      // A. Meta / Tier Scoring
      if (hero.tier === 'S+') score += 35;
      else if (hero.tier === 'S') score += 25;
      else if (hero.tier === 'A') score += 15;

      // B. Counter Logic
      enemyTeam.filter(Boolean).forEach(enemy => {
        if (hero.strongAgainst.includes(enemy.id)) {
          score += 40;
          reasons.push(`Counter kuat kepada ${enemy.name}`);
        }
        if (hero.weakAgainst.includes(enemy.id)) {
          score -= 50;
          reasons.push(`Lemah lawan ${enemy.name}`);
        }
        if (hero.id === 'harith' && enemy.role === 'Marksman' && enemy.damageType === 'Physical') {
           score += 15;
           reasons.push('Mage Gold Lane kuat lawan MM');
        }
      });

      // C. Flexibility & Role Logic
      const myRoles = myTeam.filter(Boolean).map(h => h.role);
      
      if (hero.lanes.length > 1) score += 5;

      const hasRoamer = myTeam.some(h => h && (h.role === 'Tank' || h.role === 'Support'));
      if (!hasRoamer && (hero.role === 'Tank' || hero.role === 'Support')) {
        score += 20;
      }
      
      const hasJungler = myTeam.some(h => h && h.lanes.includes('Jungle'));
      if (!hasJungler && hero.lanes.includes('Jungle')) {
        score += 15;
      }

      return { ...hero, score, reasons };
    });

    return scores.sort((a, b) => b.score - a.score).slice(0, 8);
  }, [bannedHeroes, enemyTeam, myTeam]);

  // --- LOGIC: GAME PLAN SYNOPSIS (STATIC) ---
  const gamePlan = useMemo(() => {
    if (myTeam.filter(Boolean).length < 3) return null;

    const myHeroes = myTeam.filter(Boolean);
    const hasLateGame = myHeroes.some(h => ['Claude', 'Aldous', 'Cecilion', 'Lunox'].includes(h.name));
    const hasEarlyGame = myHeroes.some(h => ['Fanny', 'Martis', 'Hilda', 'Bruno'].includes(h.name));
    const hasPickoff = myHeroes.some(h => ['Saber', 'Kaja', 'Franco', 'Chou'].includes(h.name));
    const hasTeamfight = myHeroes.some(h => ['Atlas', 'Tigreal', 'Yve', 'Terizla'].includes(h.name));

    let strategy = [];
    
    if (hasEarlyGame) strategy.push("Early Game: Main agresif. Invade jungle musuh jika boleh. Ambil Turtle pertama.");
    else strategy.push("Early Game: Main selamat. Jangan paksa war sebelum level 4 atau core item siap.");

    if (hasPickoff) strategy.push("Mid Game: Camp di bush (Hiding). Cari peluang culik (pick-off) core musuh sebelum Lord.");
    else if (hasTeamfight) strategy.push("Mid Game: Paksa teamfight 5v5 di objektif. Setup area guna skill AoE.");
    
    if (hasLateGame) strategy.push("Late Game: Lindungi damage dealer utama. Tunggu musuh silap posisi.");

    return strategy;
  }, [myTeam]);

  // --- HANDLERS ---
  const handleSlotClick = (type, index) => {
    setTargetSlot({ type, index });
    setSearchTerm('');
    setModalOpen(true);
  };

  const selectHero = (hero) => {
    if (targetSlot.type === 'ban') {
      const newBans = [...bannedHeroes];
      newBans[targetSlot.index] = hero;
      setBannedHeroes(newBans);
    } else if (targetSlot.type === 'enemy') {
      const newTeam = [...enemyTeam];
      newTeam[targetSlot.index] = hero;
      setEnemyTeam(newTeam);
    } else {
      const newTeam = [...myTeam];
      newTeam[targetSlot.index] = hero;
      setMyTeam(newTeam);
    }
    setModalOpen(false);
  };

  const removeHero = (type, index, e) => {
    e.stopPropagation();
    if (type === 'ban') {
      const newBans = [...bannedHeroes];
      newBans[index] = null;
      setBannedHeroes(newBans);
    } else if (type === 'enemy') {
      const newTeam = [...enemyTeam];
      newTeam[index] = null;
      setEnemyTeam(newTeam);
    } else {
      const newTeam = [...myTeam];
      newTeam[index] = null;
      setMyTeam(newTeam);
    }
  };

  const filteredHeroes = HERO_DATA.filter(hero => {
    const isTaken = [...bannedHeroes, ...enemyTeam, ...myTeam].some(h => h && h.id === hero.id);
    const matchName = hero.name.toLowerCase().includes(searchTerm.toLowerCase());
    return !isTaken && matchName;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500 selection:text-white pb-20">
      
      {/* --- HEADER --- */}
      <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 border-b border-blue-800/30 sticky top-0 z-40 backdrop-blur-md bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="text-yellow-400" size={24} />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                YUDAI Draft System
              </h1>
              <p className="text-[10px] text-blue-300/70 tracking-widest uppercase">Ranked • Epic+ • Gemini AI Powered</p>
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            title="Reset Draft"
          >
            <RefreshCw size={18} className="text-slate-300" />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 space-y-6">

        {/* --- BAN PHASE --- */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3 text-red-400">
            <Ban size={18} />
            <h2 className="text-sm font-bold uppercase tracking-wider">Banned Heroes (6 Slots)</h2>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            {bannedHeroes.map((hero, idx) => (
              <div 
                key={`ban-${idx}`}
                onClick={() => handleSlotClick('ban', idx)}
                className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all relative group
                  ${hero ? 'border-red-500 bg-slate-800' : 'border-slate-700 hover:border-red-500/50 border-dashed bg-slate-900'}`}
              >
                {hero ? (
                  <>
                    <div className="text-[10px] font-bold text-center leading-none overflow-hidden px-1">
                      {hero.name}
                    </div>
                    <div className="absolute inset-0 bg-red-900/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={16} className="text-white" onClick={(e) => removeHero('ban', idx, e)} />
                    </div>
                  </>
                ) : (
                  <span className="text-slate-600 text-xs">Ban</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* --- DRAFT BOARD GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* TEAM ENEMY */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex justify-between items-center px-2">
              <h3 className="font-bold text-red-400 flex items-center gap-2"><Sword size={16} /> Enemy Pick</h3>
            </div>
            {enemyTeam.map((hero, idx) => (
              <div 
                key={`enemy-${idx}`}
                onClick={() => handleSlotClick('enemy', idx)}
                className={`relative h-20 bg-slate-800 border ${hero ? 'border-red-500/30' : 'border-slate-700 border-dashed'} rounded-lg p-2 cursor-pointer hover:bg-slate-800/80 transition-all flex items-center gap-3 overflow-hidden group`}
              >
                 {hero ? (
                  <>
                    <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-sm font-bold text-slate-300">
                      {hero.name.substring(0,1)}
                    </div>
                    <div className="flex-1 z-10">
                      <div className="font-bold text-white">{hero.name}</div>
                      <div className="flex gap-1 mt-1">
                        <span className="text-[9px] px-1 bg-slate-700 rounded text-slate-300">{hero.role}</span>
                        <span className={`text-[9px] ${getTierColor(hero.tier)}`}>{hero.tier}</span>
                      </div>
                    </div>
                    <button onClick={(e) => removeHero('enemy', idx, e)} className="absolute right-2 top-2 p-1 text-red-400 hover:text-white opacity-0 group-hover:opacity-100">
                      <X size={16} />
                    </button>
                    <div className="absolute right-0 bottom-0 text-[40px] opacity-5 font-black text-white pointer-events-none">
                       {hero.lanes[0]}
                    </div>
                  </>
                 ) : (
                  <div className="w-full text-center text-xs text-slate-500 font-medium">
                    + Enemy {idx + 1}
                  </div>
                 )}
              </div>
            ))}
          </div>

          {/* CENTER: AI & ANALYSIS */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            
            {/* AI COACH BUTTON & PANEL */}
            <div className="bg-gradient-to-b from-indigo-900/40 to-slate-900/40 border border-indigo-500/30 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-indigo-300">
                  <Bot size={20} />
                  <h3 className="font-bold">Coach YUDAI (AI Powered)</h3>
                </div>
                <button 
                  onClick={callGeminiCoach}
                  disabled={isLoadingAI}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 rounded-lg text-xs font-bold transition-all shadow-lg shadow-indigo-900/50"
                >
                  {isLoadingAI ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                  {isLoadingAI ? 'Menganalisis...' : 'Analisis AI'}
                </button>
              </div>

              {aiAnalysis ? (
                 <div className="bg-slate-900/80 p-4 rounded-lg border border-indigo-500/20 text-xs md:text-sm text-indigo-100 leading-relaxed max-h-[200px] overflow-y-auto custom-scrollbar whitespace-pre-line shadow-inner">
                   {aiAnalysis}
                 </div>
              ) : aiError ? (
                <div className="text-red-400 text-xs bg-red-900/20 p-2 rounded border border-red-800">{aiError}</div>
              ) : (
                <div className="text-slate-500 text-xs italic p-2">
                  Tekan butang "Analisis AI" untuk dapatkan pandangan strategik dari Coach Gemini mengenai draft semasa.
                </div>
              )}
            </div>

            {/* Suggestion Box */}
            <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-4 flex-1 backdrop-blur-sm min-h-[300px]">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-700">
                <div className="flex items-center gap-2 text-blue-400">
                  <Target size={20} />
                  <h3 className="font-bold">Cadangan Sistem YUDAI</h3>
                </div>
                <div className="text-xs text-slate-400">Auto-Refreshes</div>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
                {recommendations.length > 0 ? recommendations.map((hero) => (
                  <div key={hero.id} className="bg-slate-800 border border-slate-700 p-3 rounded-lg hover:border-blue-500/50 transition-all group">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg bg-slate-700 shadow-inner text-slate-300`}>
                          {hero.name.substring(0,1)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-blue-100">{hero.name}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getRoleBadge(hero.role)}`}>
                              {hero.role}
                            </span>
                            {/* Show Flex Lanes */}
                            {hero.lanes.length > 1 && (
                              <span className="text-[9px] text-slate-400 bg-slate-900 px-1 rounded">Flex: {hero.lanes.join('/')}</span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1 italic line-clamp-1">{hero.desc}</p>
                        </div>
                      </div>
                      <div className={`text-xl font-bold ${hero.score > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {hero.score}
                      </div>
                    </div>
                    
                    {/* Alasan Munasabah Section */}
                    <div className="mt-3 pt-2 border-t border-slate-700/50 space-y-1">
                      {hero.reasons.length > 0 ? hero.reasons.map((reason, i) => (
                        <div key={i} className="text-xs text-emerald-300 flex items-start gap-1.5">
                          <CheckCircle size={12} className="mt-0.5 shrink-0" />
                          <span>{reason}</span>
                        </div>
                      )) : (
                        <div className="text-xs text-slate-500 flex items-center gap-1">
                          <Info size={12} /> Pilihan solid berdasarkan meta semasa.
                        </div>
                      )}
                    </div>
                    
                    {/* Quick Pick Button inside card */}
                    <button 
                      onClick={() => {
                        // Find first empty slot in myTeam
                        const emptyIdx = myTeam.findIndex(x => x === null);
                        if(emptyIdx !== -1) {
                          const newTeam = [...myTeam];
                          newTeam[emptyIdx] = hero;
                          setMyTeam(newTeam);
                        }
                      }}
                      className="mt-3 w-full py-1.5 bg-blue-600/20 hover:bg-blue-600 text-blue-200 hover:text-white text-xs rounded transition-colors font-medium opacity-0 group-hover:opacity-100"
                    >
                      Pilih {hero.name}
                    </button>
                  </div>
                )) : (
                  <div className="text-center py-10 text-slate-500 text-sm">
                    Tiada cadangan tersedia. Sila reset atau pilih hero musuh.
                  </div>
                )}
              </div>
            </div>

            {/* Game Plan Synopsis (Shows when 3+ heroes picked) */}
            {gamePlan && (
              <div className="bg-emerald-900/20 border border-emerald-800/50 rounded-xl p-4 animate-fade-in">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <FileText size={18} />
                  <h3 className="font-bold text-sm uppercase">Sinopsis Game Plan</h3>
                </div>
                <div className="space-y-2">
                  {gamePlan.map((plan, i) => (
                    <p key={i} className="text-xs md:text-sm text-emerald-100/80 leading-relaxed pl-3 border-l-2 border-emerald-600">
                      {plan}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* TEAM ALLY */}
          <div className="lg:col-span-3 space-y-3">
             <div className="flex justify-between items-center px-2">
              <h3 className="font-bold text-blue-400 flex items-center gap-2"><Users size={16} /> My Team</h3>
            </div>
            {myTeam.map((hero, idx) => (
              <div 
                key={`my-${idx}`}
                onClick={() => handleSlotClick('my', idx)}
                className={`relative h-20 bg-slate-800 border ${hero ? 'border-blue-500/30' : 'border-slate-700 border-dashed'} rounded-lg p-2 cursor-pointer hover:bg-slate-800/80 transition-all flex items-center gap-3 overflow-hidden group`}
              >
                 {hero ? (
                  <>
                    <div className="w-12 h-12 bg-blue-900/50 rounded-full flex items-center justify-center text-sm font-bold text-blue-200">
                      {hero.name.substring(0,1)}
                    </div>
                    <div className="flex-1 z-10">
                      <div className="font-bold text-white">{hero.name}</div>
                       <div className="flex gap-1 mt-1">
                        <span className="text-[9px] px-1 bg-slate-700 rounded text-slate-300">{hero.role}</span>
                        <span className={`text-[9px] ${getTierColor(hero.tier)}`}>{hero.tier}</span>
                      </div>
                    </div>
                    <button onClick={(e) => removeHero('my', idx, e)} className="absolute right-2 top-2 p-1 text-red-400 hover:text-white opacity-0 group-hover:opacity-100">
                      <X size={16} />
                    </button>
                     <div className="absolute right-0 bottom-0 text-[40px] opacity-5 font-black text-blue-200 pointer-events-none">
                       {hero.lanes[0]}
                    </div>
                  </>
                 ) : (
                  <div className="w-full text-center text-xs text-slate-500 font-medium">
                    + Pick Hero {idx + 1}
                  </div>
                 )}
              </div>
            ))}

            {/* FEEDBACK BUTTON */}
            {myTeam.every(Boolean) && (
              <button 
                onClick={() => setShowFeedback(true)}
                className="w-full mt-4 py-3 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 rounded-lg text-sm text-white font-bold border border-slate-600 shadow-lg"
              >
                Rekod Keputusan (Feedback)
              </button>
            )}
          </div>
        </div>

        {/* FEEDBACK RESULT DISPLAY (Mock) */}
        {gameResult && (
          <div className={`mt-6 p-4 rounded-lg border flex justify-between items-center ${gameResult === 'Win' ? 'bg-blue-900/30 border-blue-500/50' : 'bg-red-900/30 border-red-500/50'}`}>
            <div>
              <span className="font-bold text-lg">{gameResult === 'Win' ? 'Victory!' : 'Defeat'}</span>
              <p className="text-xs text-slate-400">Keputusan draft ini telah direkodkan ke dalam sistem YUDAI.</p>
            </div>
            <button onClick={() => setGameResult(null)} className="text-xs underline text-slate-400">Tutup</button>
          </div>
        )}

      </main>

      {/* --- FOOTER --- */}
      <footer className="mt-12 border-t border-slate-800 bg-slate-900 py-6 text-center">
        <p className="text-slate-500 text-sm">
          Sistem dibangunkan oleh <span className="text-blue-400 font-bold">YUDAI</span>
        </p>
        <p className="text-slate-600 text-xs mt-1">
          Berdasarkan data meta rank/tournament terkini (Mobile Legends: Bang Bang)
        </p>
      </footer>

      {/* --- MODAL SELECT HERO --- */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 w-full max-w-3xl rounded-xl border border-slate-700 shadow-2xl flex flex-col h-[85vh]">
            <div className="p-4 border-b border-slate-700 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {targetSlot.type === 'ban' ? 'Pilih Hero untuk Ban' : targetSlot.type === 'enemy' ? 'Pilih Enemy Hero' : 'Pilih Hero Kita'}
                </h3>
                <p className="text-xs text-slate-400">Cari ikut nama atau role</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="bg-slate-800 p-2 rounded-full hover:bg-slate-700"><X /></button>
            </div>
            
            <div className="p-4 border-b border-slate-700">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Cth: Arlott, Fanny..." 
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-blue-500 text-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 content-start">
              {filteredHeroes.map(hero => (
                <button
                  key={hero.id}
                  onClick={() => selectHero(hero)}
                  className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-slate-800 border border-transparent hover:border-slate-600 transition-all"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm bg-slate-700 border-2 border-slate-600`}>
                    {hero.name.substring(0, 1)}
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-bold text-slate-200 truncate w-20">{hero.name}</div>
                    <div className="text-[9px] text-slate-500">{hero.lanes.join('/')}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL FEEDBACK --- */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 w-full max-w-sm text-center space-y-4">
            <h3 className="text-xl font-bold">Keputusan Perlawanan?</h3>
            <p className="text-slate-400 text-sm">Adakah draft ini berjaya membawa kemenangan?</p>
            <div className="flex gap-3 justify-center">
              <button 
                onClick={() => { setGameResult('Win'); setShowFeedback(false); }}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold"
              >
                <ThumbsUp size={18} /> MENANG
              </button>
              <button 
                onClick={() => { setGameResult('Loss'); setShowFeedback(false); }}
                className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 rounded-lg font-bold"
              >
                <ThumbsDown size={18} /> KALAH
              </button>
            </div>
            <button onClick={() => setShowFeedback(false)} className="text-slate-500 text-xs mt-4">Batal</button>
          </div>
        </div>
      )}

    </div>
  );
}