// =========================================================================
// --- BASE DE DONNÉES BASKETBALL (140 Mots sur 7 Niveaux) ---
// =========================================================================
const basketballData = [
    // NIVEAU 1 : Le Terrain & L'Équipement de Base (20 mots)
    { en: "Ball", fr: "Ballon", emoji: "⚽", level: 1 },
    { en: "Hoop", fr: "Panier / Cerceau", emoji: "⭕", level: 1 },
    { en: "Net", fr: "Filet", emoji: "🕸️", level: 1 },
    { en: "Backboard", fr: "Panneau", emoji: "🔲", level: 1 },
    { en: "Rim", fr: "Arceau", emoji: "⭕", level: 1 },
    { en: "Court", fr: "Terrain", emoji: "🏟️", level: 1 },
    { en: "Jersey", fr: "Maillot", emoji: "👕", level: 1 },
    { en: "Sneakers", fr: "Baskets / Sneakers", emoji: "👟", level: 1 },
    { en: "Whistle", fr: "Sifflet", emoji: "😗", level: 1 },
    { en: "Scoreboard", fr: "Tableau d'affichage", emoji: "📊", level: 1 },
    { en: "Key", fr: "Raquette", emoji: "🔑", level: 1 },
    { en: "Free throw line", fr: "Ligne des lancers francs", emoji: "➖", level: 1 },
    { en: "Three-point line", fr: "Ligne à trois points", emoji: "➖", level: 1 },
    { en: "Half-court", fr: "Milieu de terrain", emoji: "🔲", level: 1 },
    { en: "Sideline", fr: "Ligne de touche", emoji: "➖", level: 1 },
    { en: "Baseline", fr: "Ligne de fond", emoji: "➖", level: 1 },
    { en: "Bench", fr: "Banc de touche", emoji: "🪑", level: 1 },
    { en: "Locker room", fr: "Vestiaire", emoji: "🚪", level: 1 },
    { en: "Towel", fr: "Serviette", emoji: "🧣", level: 1 },
    { en: "Water bottle", fr: "Gourde", emoji: "🍼", level: 1 },

    // NIVEAU 2 : Les Joueurs & Les Postes (20 mots)
    { en: "Player", fr: "Joueur / Joueuse", emoji: "🧍", level: 2 },
    { en: "Team", fr: "Équipe", emoji: "👥", level: 2 },
    { en: "Coach", fr: "Entraîneur / Coach", emoji: "📋", level: 2 },
    { en: "Captain", fr: "Capitaine", emoji: "👑", level: 2 },
    { en: "Point guard", fr: "Meneur", emoji: "🪄", level: 2 },
    { en: "Shooting guard", fr: "Arrière", emoji: "🎯", level: 2 },
    { en: "Small forward", fr: "Ailier", emoji: "⚡", level: 2 },
    { en: "Power forward", fr: "Ailier fort", emoji: "🧱", level: 2 },
    { en: "Center", fr: "Pivot", emoji: "🦒", level: 2 },
    { en: "Substitute", fr: "Remplaçant", emoji: "🔄", level: 2 },
    { en: "Teammate", fr: "Coéquipier", emoji: "🤝", level: 2 },
    { en: "Defender", fr: "Défenseur", emoji: "🛡️", level: 2 },
    { en: "Attacker", fr: "Attaquant", emoji: "⚔️", level: 2 },
    { en: "Referee", fr: "Arbitre", emoji: "🧑‍⚖️", level: 2 },
    { en: "Scorer", fr: "Marqueur / Scoreur", emoji: "📊", level: 2 },
    { en: "Benchwarmer", fr: "Joueur de banc", emoji: "🪑", level: 2 },
    { en: "Roster", fr: "Effectif / Équipe", emoji: "📋", level: 2 },
    { en: "MVP", fr: "Meilleur joueur / MVP", emoji: "👑", level: 2 },
    { en: "Rookie", fr: "Débutant / Rookie", emoji: "👶", level: 2 },
    { en: "Starter", fr: "Titulaire", emoji: "🌟", level: 2 },

    // NIVEAU 3 : Fondamentaux du Dribble & de la Passe (20 mots)
    { en: "Dribble", fr: "Dribbler / Dribble", emoji: "🌊", level: 3 },
    { en: "Pass", fr: "Passe", emoji: "➡️", level: 3 },
    { en: "Crossover", fr: "Crossover / Changement de main", emoji: "🔀", level: 3 },
    { en: "Bounce pass", fr: "Passe à terre", emoji: "👇", level: 3 },
    { en: "Chest pass", fr: "Passe de poitrine", emoji: "🧍", level: 3 },
    { en: "Overhead pass", fr: "Passe au-dessus de la tête", emoji: "🔝", level: 3 },
    { en: "Possession", fr: "Possession", emoji: "⚽", level: 3 },
    { en: "Assist", fr: "Passe décisive", emoji: "🪄", level: 3 },
    { en: "Ball handling", fr: "Maniement de ballon", emoji: "🎨", level: 3 },
    { en: "Double dribble", fr: "Reprise de dribble", emoji: "🛑", level: 3 },
    { en: "Travel", fr: "Marcher", emoji: "👣", level: 3 },
    { en: "Carrying", fr: "Porter de ballon", emoji: "🫳", level: 3 },
    { en: "Turnover", fr: "Balle perdue", emoji: "❌", level: 3 },
    { en: "Drive", fr: "Pénétration / Drive", emoji: "🚀", level: 3 },
    { en: "Spin move", fr: "Pivotement / Spin move", emoji: "🔄", level: 3 },
    { en: "Behind-the-back", fr: "Dans le dos", emoji: "🔙", level: 3 },
    { en: "Between-the-legs", fr: "Entre les jambes", emoji: "🩲", level: 3 },
    { en: "Pump fake", fr: "Feinte de tir", emoji: "🎭", level: 3 },
    { en: "Triple threat", fr: "Triple menace", emoji: "🔱", level: 3 },
    { en: "No-look pass", fr: "Passe aveugle", emoji: "👁️‍🗨️", level: 3 },

    // NIVEAU 4 : Techniques de Tir & Finition (20 mots)
    { en: "Shot", fr: "Tir / Frappe", emoji: "🎯", level: 4 },
    { en: "Layup", fr: "Double pas / Layup", emoji: "🏃", level: 4 },
    { en: "Dunk", fr: "Dunk / Smash", emoji: "💥", level: 4 },
    { en: "Jump shot", fr: "Tir en suspension", emoji: "🦘", level: 4 },
    { en: "Free throw", fr: "Lancer franc", emoji: "🎯", level: 4 },
    { en: "Three-pointer", fr: "Tir à trois points", emoji: "🚀", level: 4 },
    { en: "Hook shot", fr: "Bras roulé / Hook", emoji: "🪝", level: 4 },
    { en: "Bank shot", fr: "Tir avec la planche", emoji: "🔲", level: 4 },
    { en: "Airball", fr: "Airball / Tir manqué", emoji: "💨", level: 4 },
    { en: "Swish", fr: "Tir net / Swish", emoji: "✨", level: 4 },
    { en: "Fadeaway", fr: "Tir en reculant", emoji: "🔙", level: 4 },
    { en: "Floater", fr: "Flotteur / Floater", emoji: "💧", level: 4 },
    { en: "Alley-oop", fr: "Alley-oop", emoji: "🛫", level: 4 },
    { en: "Release", fr: "Déclenchement du tir", emoji: "📤", level: 4 },
    { en: "Shooting hand", fr: "Main de tir", emoji: "✋", level: 4 },
    { en: "Follow-through", fr: "Finition du geste (poignet)", emoji: "🫳", level: 4 },
    { en: "Range", fr: "Portée de tir", emoji: "📏", level: 4 },
    { en: "Clutch", fr: "Décisif / Clutch", emoji: "⏱️", level: 4 },
    { en: "Buzzer-beater", fr: "Tir au buzzer", emoji: "🚨", level: 4 },
    { en: "Basket", fr: "Panier réussi", emoji: "💯", level: 4 },

    // NIVEAU 5 : Défense, Rebond & Protection (20 mots)
    { en: "Rebound", fr: "Rebond", emoji: "🗑️", level: 5 },
    { en: "Block", fr: "Contre / Block", emoji: "❌", level: 5 },
    { en: "Box out", fr: "Écran de retard / Box out", emoji: "🧱", level: 5 },
    { en: "Screen", fr: "Écran", emoji: "🧱", level: 5 },
    { en: "Man-to-man", fr: "Défense individuelle", emoji: "🧍", level: 5 },
    { en: "Zone defense", fr: "Défense en zone", emoji: "🔲", level: 5 },
    { en: "Intercept", fr: "Intercepter", emoji: "⚙️", level: 5 },
    { en: "Deflection", fr: "Déviation de balle", emoji: "〰️", level: 5 },
    { en: "Charge", fr: "Passage en force", emoji: "💥", level: 5 },
    { en: "Blocking foul", fr: "Faute d'obstruction", emoji: "🛑", level: 5 },
    { en: "Personal foul", fr: "Faute personnelle", emoji: "⚠️", level: 5 },
    { en: "Technical foul", fr: "Faute technique", emoji: "📜", level: 5 },
    { en: "Flagrant foul", fr: "Faute flagrante", emoji: "🟥", level: 5 },
    { en: "Shot clock violation", fr: "Règle des 24 secondes", emoji: "⏳", level: 5 },
    { en: "Backcourt violation", fr: "Retour en zone", emoji: "↩️", level: 5 },
    { en: "Double team", fr: "Prise à deux", emoji: "👥", level: 5 },
    { en: "Help defense", fr: "Aide défensive", emoji: "🛡️", level: 5 },
    { en: "Contest", fr: "Contester un tir", emoji: "👁️‍🗨️", level: 5 },
    { en: "Steal", fr: "Interception / Ballon volé", emoji: "🥷", level: 5 },
    { en: "Pressing", fr: "Pressing défensif", emoji: "🧱", level: 5 },

    // NIVEAU 6 : Match, Déroulement & Règlements (20 mots)
    { en: "Game", fr: "Match", emoji: "🎮", level: 6 },
    { en: "Quarter", fr: "Quart-temps", emoji: "1️⃣", level: 6 },
    { en: "Halftime", fr: "Mi-temps", emoji: "2️⃣", level: 6 },
    { en: "Overtime", fr: "Prolongation", emoji: "⏳", level: 6 },
    { en: "Time-out", fr: "Temps mort", emoji: "⏱️", level: 6 },
    { en: "Jump ball", fr: "Entre-deux", emoji: "🤼", level: 6 },
    { en: "Out of bounds", fr: "Hors limite", emoji: "🚫", level: 6 },
    { en: "Inbound", fr: "Remise en jeu", emoji: "📥", level: 6 },
    { en: "Playbook", fr: "Cahier de systèmes", emoji: "📋", level: 6 },
    { en: "Pick and roll", fr: "Écran et roulade", emoji: "🔗", level: 6 },
    { en: "Fast break", fr: "Contre-attaque", emoji: "⚡", level: 6 },
    { en: "Free agent", fr: "Agent libre", emoji: "💼", level: 6 },
    { en: "Draft", fr: "Draft / Recrutement", emoji: "📋", level: 6 },
    { en: "Trade", fr: "Échange de joueur", emoji: "🔄", level: 6 },
    { en: "Warm-up", fr: "Échauffement", emoji: "🏃‍♂️", level: 6 },
    { en: "Tip-off", fr: "Coup d'envoi", emoji: "⏱️", level: 6 },
    { en: "Possession arrow", fr: "Flèche de possession", emoji: "🏹", level: 6 },
    { en: "Baseline out of bounds", fr: "Remise en jeu ligne de fond", emoji: "📥", level: 6 },
    { en: "Substitution", fr: "Remplacement", emoji: "🔄", level: 6 },
    { en: "Final whistle", fr: "Coup de sifflet final", emoji: "🏁", level: 6 },

    // NIVEAU 7 : Performance, Statistiques & Hype Culture (20 mots)
    { en: "Stats", fr: "Statistiques", emoji: "📊", level: 7 },
    { en: "Triple-double", fr: "Triple-double", emoji: "📊", level: 7 },
    { en: "Double-double", fr: "Double-double", emoji: "📊", level: 7 },
    { en: "Box score", fr: "Feuille de match", emoji: "📄", level: 7 },
    { en: "Ankle breaker", fr: "Crossover fatal / Briseur de cheville", emoji: "⚡", level: 7 },
    { en: "Posterize", fr: "Postériser / Dunk sur défenseur", emoji: "💥", level: 7 },
    { en: "Air time", fr: "Temps de suspension en l'air", emoji: "🛫", level: 7 },
    { en: "Championship", fr: "Championnat", emoji: "🏆", level: 7 },
    { en: "Ring", fr: "Bague de champion", emoji: "💍", level: 7 },
    { en: "Trophy", fr: "Trophée", emoji: "🏆", level: 7 },
    { en: "Fan", fr: "Supporter / Fan", emoji: "🗣️", level: 7 },
    { en: "Arena", fr: "Arène / Salle omnisports", emoji: "🏟️", level: 7 },
    { en: "Franchise", fr: "Franchise / Club", emoji: "🏢", level: 7 },
    { en: "League", fr: "Ligue (Ex: NBA)", emoji: "🌍", level: 7 },
    { en: "Draft pick", fr: "Choix de draft", emoji: "🔢", level: 7 },
    { en: "All-Star", fr: "Joueur étoile / All-Star", emoji: "⭐", level: 7 },
    { en: "Playmaking", fr: "Création de jeu", emoji: "🪄", level: 7 },
    { en: "Iso", fr: "Isolation / Un contre un", emoji: "🧍", level: 7 },
    { en: "High flyer", fr: "Voltigeur / Grand sauteur", emoji: "🦘", level: 7 },
    { en: "Clutchness", fr: "Sang-froid / Capacité clutch", emoji: "💯", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES TACTIQUES ---
const badgesDatabase = [
    { id: "first_perfect", title: "Coup de Chapeau ! 🎯", desc: "Un perfect de 10/10 en Qualification. Zéro perte de balle.", icon: "🏀", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "MVP de l'Atelier ! 🔥", desc: "Série légendaire de 15 dribbles linguistiques d'affilée sans faute.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Buzzer Beater 🕒", desc: "20 paniers verrouillés en mode Tir au Buzzer Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,255,204,0.4)]" },
    { id: "polyglotte", title: "Hall of Famer 🦾", desc: "Tu as ouvert l'accès aux divisions d'élite du niveau 7.", icon: "🏆", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = basketballData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_bball', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-table-cells-large text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-table-cells-large text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF5500', '#00FFCC', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- CONFIGURATION DE L'HISTORIQUE ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_bball', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_bball', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- GRADATION DES RANGS ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Rookie du Banc ♟️";
    if (pLevel >= 3) title = "Titulaire du Playground 🏀";
    if (pLevel >= 6) title = "Meneur All-Star Élite 🌟";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Capitaine de Franchise 🏆";
    if (pLevel >= 12) title = "Légende de la NBA 💎";
    if (pLevel >= 15) title = "Hall of Famer Suprême G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la rupture de ton contrat d'arène et le wipe complet de ton ELO ?")) {
        const keysToRemove = ['oe_total_points_bball', 'oe_high_quiz_bball', 'oe_high_speak_bball', 'oe_high_timeattack_bball', 'oe_max_streak_bball', 'oe_fav_bball', 'oe_error_history_bball', 'oe_unlocked_badges_bball'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("EEPROM effacée. Prêt pour une nouvelle pré-saison !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_bball', totalPoints);
    localStorage.setItem('oe_high_quiz_bball', highScores.quiz);
    localStorage.setItem('oe_high_speak_bball', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_bball', highScores.timeattack);
    localStorage.setItem('oe_max_streak_bball', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_bball')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_bball')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_bball')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_bball')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_bball')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_bball')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_bball')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_bball')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}