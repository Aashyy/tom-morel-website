/* ===== MINI-JEUX "QUIZ ET JEUX" ===== */

const GAMES = document.querySelectorAll('.game-tab');
GAMES.forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.game-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
  tab.classList.add('active');
  document.getElementById('game-' + tab.dataset.game).classList.add('active');
}));

function resetPanel(id, html) {
  const panel = document.getElementById('game-' + id);
  panel.innerHTML = html;
  return panel;
}

function scoreHTML(msg) {
  return '<div class="game-score">' + msg + ' <button class="game-replay">Rejouer</button></div>';
}

/* ---------- 1. QUIZ ECLAIR ---------- */
const QUIZ_Q = [
  { q: "Que signifie le sigle BTS SAM ?", c: ["Support à l'Action Managériale", "Secrétariat Avancé de Management", "Systèmes Administratifs Modernes"], a: 0 },
  { q: "Avec un BTS Tourisme, où peut-on travailler ?", c: ["À l'hôpital", "Dans les agences et offices de tourisme", "Dans une usine"], a: 1 },
  { q: "Que signifie la MDL ?", c: ["La Maison Des Livres", "La Maison Des Lycéens", "Le Musée Du Lycée"], a: 1 },
  { q: "Qui gère la Maison des Lycéens ?", c: ["Les professeurs", "La direction", "Les élèves"], a: 2 },
  { q: "Quel organisme aide à s'orienter après le Bac ?", c: ["L'Onisep", "La Poste", "Pôle Emploi"], a: 0 },
  { q: "Que signifie le CVL ?", c: ["Le Club des Volleyeurs du Lycée", "Le Conseil de Vie Lycéenne", "Le Centre de Vacances du Lycée"], a: 1 },
  { q: "Quand peut-on faire du sport avec l'Association Sportive ?", c: ["Le dimanche", "Entre midi et deux ou le mercredi après-midi", "Le samedi soir"], a: 1 },
  { q: "Quel métier peut-on viser en insertion directe après le Bac ?", c: ["Pilote de ligne", "Agent d'escale", "Astronaute"], a: 1 }
];

function lancerQuizEclair() {
  const panel = resetPanel('quiz', '<div class="game-question"></div><div class="game-choices"></div>');
  const qEl = panel.querySelector('.game-question');
  const cEl = panel.querySelector('.game-choices');
  let i = 0, score = 0;
  function afficher() {
    if (i >= QUIZ_Q.length) {
      qEl.innerHTML = '🎉 Fini ! Ton score : <strong>' + score + ' / ' + QUIZ_Q.length + '</strong>';
      cEl.innerHTML = scoreHTML('');
      cEl.querySelector('.game-replay').onclick = lancerQuizEclair;
      return;
    }
    qEl.textContent = 'Question ' + (i + 1) + '/' + QUIZ_Q.length + ' — ' + QUIZ_Q[i].q;
    cEl.innerHTML = '';
    QUIZ_Q[i].c.forEach((choix, k) => {
      const b = document.createElement('button');
      b.className = 'game-choice';
      b.textContent = choix;
      b.onclick = () => {
        if (k === QUIZ_Q[i].a) { score++; b.classList.add('bon'); }
        else { b.classList.add('mauvais'); cEl.children[QUIZ_Q[i].a].classList.add('bon'); }
        Array.from(cEl.children).forEach(x => x.disabled = true);
        setTimeout(() => { i++; afficher(); }, 900);
      };
      cEl.appendChild(b);
    });
  }
  afficher();
}

/* ---------- 2. VRAI OU FAUX ---------- */
const VF_Q = [
  { s: "Le Bac Pro Accueil apprend à gérer les clients mécontents.", v: true },
  { s: "La MDL est gérée par les professeurs.", v: false },
  { s: "Le CVL organise le bal des terminales.", v: true },
  { s: "On peut devenir agent d'escale juste après le Bac.", v: true },
  { s: "Pendant la Journée Portes Ouvertes, les élèves créent des badges.", v: true },
  { s: "Le site est hébergé par GitHub Pages.", v: true },
  { s: "Le Bac Pro Accueil n'apprend aucune langue étrangère.", v: false },
  { s: "La Nuit de l'Orientation accueille seulement les professeurs.", v: false }
];

function lancerVF() {
  const panel = resetPanel('vf', '<div class="game-question"></div><div class="game-choices"></div>');
  const qEl = panel.querySelector('.game-question');
  const cEl = panel.querySelector('.game-choices');
  let i = 0, score = 0;
  function afficher() {
    if (i >= VF_Q.length) {
      qEl.innerHTML = '🎉 Fini ! Ton score : <strong>' + score + ' / ' + VF_Q.length + '</strong>';
      cEl.innerHTML = scoreHTML('');
      cEl.querySelector('.game-replay').onclick = lancerVF;
      return;
    }
    qEl.textContent = 'Affirmation ' + (i + 1) + '/' + VF_Q.length + ' — ' + VF_Q[i].s;
    cEl.innerHTML = '';
    ['✅ Vrai', '❌ Faux'].forEach((txt, k) => {
      const b = document.createElement('button');
      b.className = 'game-choice';
      b.textContent = txt;
      b.onclick = () => {
        const juste = (k === 0) === VF_Q[i].v;
        if (juste) { score++; b.classList.add('bon'); }
        else b.classList.add('mauvais');
        Array.from(cEl.children).forEach(x => x.disabled = true);
        setTimeout(() => { i++; afficher(); }, 800);
      };
      cEl.appendChild(b);
    });
  }
  afficher();
}

/* ---------- 3. MEMORY ---------- */
const MEMORY_PAIRS = [
  ["BTS Tourisme", "Agences de voyage"],
  ["BTS SAM", "Assistant de direction"],
  ["But TC", "Commerce"],
  ["MDL", "Projets des élèves"],
  ["AS", "Sport au lycée"],
  ["CVL", "Le bal des terminales"]
];

function lancerMemory() {
  const panel = resetPanel('memory', '<div class="game-info"></div><div class="memory-grid"></div>');
  const info = panel.querySelector('.game-info');
  const grid = panel.querySelector('.memory-grid');
  const cartes = [];
  MEMORY_PAIRS.forEach((p, id) => {
    cartes.push({ id, txt: p[0] }, { id, txt: p[1] });
  });
  cartes.sort(() => Math.random() - 0.5);
  let retournees = [], trouvees = 0, essais = 0, lock = false;
  info.textContent = 'Paires trouvées : 0/6 — Essais : 0';
  cartes.forEach(c => {
    const d = document.createElement('button');
    d.className = 'memory-card';
    d.textContent = '?';
    d.onclick = () => {
      if (lock || d.classList.contains('visible')) return;
      d.classList.add('visible');
      d.textContent = c.txt;
      retournees.push({ c, d });
      if (retournees.length === 2) {
        essais++;
        if (retournees[0].c.id === retournees[1].c.id) {
          retournees[0].d.classList.add('trouvee');
          retournees[1].d.classList.add('trouvee');
          trouvees++;
          retournees = [];
          info.textContent = 'Paires trouvées : ' + trouvees + '/6 — Essais : ' + essais;
          if (trouvees === MEMORY_PAIRS.length) {
            info.innerHTML = '🎉 Bravo ! Toutes les paires en <strong>' + essais + ' essais</strong> !';
            const rp = document.createElement('button');
            rp.className = 'game-replay';
            rp.textContent = 'Rejouer';
            rp.onclick = lancerMemory;
            info.appendChild(rp);
          }
        } else {
          lock = true;
          setTimeout(() => {
            retournees.forEach(x => { x.d.classList.remove('visible'); x.d.textContent = '?'; });
            retournees = [];
            lock = false;
            info.textContent = 'Paires trouvées : ' + trouvees + '/6 — Essais : ' + essais;
          }, 800);
        }
      }
    };
    grid.appendChild(d);
  });
}

/* ---------- 4. LE PENDU ---------- */
const PENDU_MOTS = ["ACCUEIL", "PLANNING", "RESERVATION", "CONGRES", "ORIENTATION", "VISITEURS", "FILIERE", "BADGES", "TELEPHONE", "LYCEE"];
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

function lancerPendu() {
  const panel = resetPanel('pendu', '<div class="game-info"></div><div class="pendu-word"></div><div class="pendu-clavier"></div>');
  const info = panel.querySelector('.game-info');
  const motEl = panel.querySelector('.pendu-word');
  const clavier = panel.querySelector('.pendu-clavier');
  const mot = PENDU_MOTS[Math.floor(Math.random() * PENDU_MOTS.length)];
  let trouve = [], vies = 6;
  function afficher() {
    motEl.textContent = mot.split('').map(l => trouve.includes(l) ? l : '_').join(' ');
    info.textContent = '❤️ '.repeat(vies) + '🖤 '.repeat(6 - vies) + '— Mot lié au Bac Pro Accueil';
    if (mot.split('').every(l => trouve.includes(l))) {
      info.innerHTML = '🎉 Gagné ! Le mot était <strong>' + mot + '</strong>';
      clavier.innerHTML = '';
      const rp = document.createElement('button');
      rp.className = 'game-replay';
      rp.textContent = 'Rejouer';
      rp.onclick = lancerPendu;
      clavier.appendChild(rp);
    } else if (vies === 0) {
      info.innerHTML = '💀 Perdu ! Le mot était <strong>' + mot + '</strong>';
      clavier.innerHTML = '';
      const rp = document.createElement('button');
      rp.className = 'game-replay';
      rp.textContent = 'Rejouer';
      rp.onclick = lancerPendu;
      clavier.appendChild(rp);
    }
  }
  ALPHABET.forEach(l => {
    const b = document.createElement('button');
    b.className = 'pendu-lettre';
    b.textContent = l;
    b.onclick = () => {
      if (vies === 0 || mot.split('').every(x => trouve.includes(x))) return;
      b.disabled = true;
      if (mot.includes(l)) trouve.push(l);
      else vies--;
      afficher();
    };
    clavier.appendChild(b);
  });
  afficher();
}

/* ---------- 5. QUI SUIS-JE ? ---------- */
const RIDDLES = [
  { c: ["On me crée pour la Journée Portes Ouvertes.", "On me porte autour du cou.", "Je donne ton nom aux visiteurs."], rep: "Les badges", faux: ["Les plannings", "Les conférences", "Les courriels"] },
  { c: ["Je me déroule le soir.", "Collégiens, élèves et familles viennent me voir.", "Je parle d'orientation."], rep: "La Nuit de l'Orientation", faux: ["La Journée Portes Ouvertes", "Le bal des terminales", "Le congrès"] },
  { c: ["Je suis gérée par les élèves.", "J'organise des projets culturels.", "Mon sigle a trois lettres."], rep: "La MDL", faux: ["Le CVL", "L'AS", "L'Onisep"] },
  { c: ["Je travaille avec les voyageurs.", "Je peux être à l'aéroport.", "On peut me devenir en insertion directe après le Bac."], rep: "Agent d'escale", faux: ["Assistant de direction", "Directeur de publication", "Développeuse"] },
  { c: ["Je gère les courriels.", "Je tiens les plannings.", "Je fais partie de la gestion administrative."], rep: "Les réservations et plannings", faux: ["L'animation des stands", "Le guidage des visiteurs", "La création des badges"] }
];

function lancerQuiSuisJe() {
  const panel = resetPanel('quisuisje', '<div class="game-question"></div><div class="game-info"></div><div class="game-choices"></div>');
  const qEl = panel.querySelector('.game-question');
  const info = panel.querySelector('.game-info');
  const cEl = panel.querySelector('.game-choices');
  let i = 0, score = 0;
  function afficher() {
    if (i >= RIDDLES.length) {
      qEl.innerHTML = '🎉 Fini ! Ton score : <strong>' + score + ' / ' + (RIDDLES.length * 30) + ' points</strong>';
      cEl.innerHTML = scoreHTML('');
      cEl.querySelector('.game-replay').onclick = lancerQuiSuisJe;
      return;
    }
    const r = RIDDLES[i];
    let indice = 0;
    const points = [30, 20, 10];
    qEl.textContent = 'Énigme ' + (i + 1) + '/' + RIDDLES.length + ' — Qui suis-je ?';
    info.textContent = '💡 Indice : ' + r.c[0] + ' (vaut ' + points[0] + ' points)';
    const reponses = [r.rep, ...r.faux].sort(() => Math.random() - 0.5);
    cEl.innerHTML = '';
    reponses.forEach(txt => {
      const b = document.createElement('button');
      b.className = 'game-choice';
      b.textContent = txt;
      b.onclick = () => {
        if (txt === r.rep) {
          score += points[indice];
          b.classList.add('bon');
          Array.from(cEl.children).forEach(x => x.disabled = true);
          setTimeout(() => { i++; afficher(); }, 900);
        } else {
          b.classList.add('mauvais');
          b.disabled = true;
          indice++;
          if (indice < r.c.length) info.textContent = '💡 Nouvel indice : ' + r.c[indice] + ' (vaut ' + points[indice] + ' points)';
          else {
            Array.from(cEl.children).forEach(x => { x.disabled = true; if (x.textContent === r.rep) x.classList.add('bon'); });
            setTimeout(() => { i++; afficher(); }, 1200);
          }
        }
      };
      cEl.appendChild(b);
    });
  }
  afficher();
}

/* ---------- LANCEMENT ---------- */
lancerQuizEclair();
lancerVF();
lancerMemory();
lancerPendu();
lancerQuiSuisJe();
