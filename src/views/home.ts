import { dbService, resolveUrl } from '../db';
import { renderLayout, setupLayoutEvents } from '../components/layout';

/**
 * High-detail traditional Kerala Caparisoned Tusker (ഗജവീരൻ)
 * with Mahout (പാപ്പാൻ) holding the Ankush stick (തോട്ടി).
 */
function getTraditionalElephantSvg(): string {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 280" class="procession-elephant-svg" aria-label="Kerala Pooram Elephant with Mahout">
  <defs>
    <linearGradient id="goldPlateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFEAA7" />
      <stop offset="50%" stop-color="#D4AF37" />
      <stop offset="100%" stop-color="#996515" />
    </linearGradient>
    <linearGradient id="silkMaroonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A51D1D" />
      <stop offset="60%" stop-color="#7B0F0F" />
      <stop offset="100%" stop-color="#4E0808" />
    </linearGradient>
    <radialGradient id="tuskGrad" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFDF7" />
      <stop offset="70%" stop-color="#F2E6CE" />
      <stop offset="100%" stop-color="#D9C29E" />
    </radialGradient>
  </defs>

  <!-- Elephant Shadow -->
  <ellipse cx="160" cy="265" rx="90" ry="10" fill="rgba(0,0,0,0.2)" />

  <!-- Far Hind Leg -->
  <g class="leg-far-back">
    <animateTransform attributeName="transform" type="rotate"
      values="10 100 190; -12 100 190; 10 100 190" dur="0.85s" repeatCount="indefinite" />
    <path d="M90 180 Q92 230 95 260 L115 260 Q118 225 120 185 Z" fill="#2E2B2A"/>
    <ellipse cx="105" cy="260" rx="12" ry="5" fill="#222"/>
  </g>

  <!-- Far Front Leg -->
  <g class="leg-far-front">
    <animateTransform attributeName="transform" type="rotate"
      values="-12 185 190; 12 185 190; -12 185 190" dur="0.85s" repeatCount="indefinite" />
    <path d="M175 180 Q178 225 180 260 L200 260 Q203 225 205 180 Z" fill="#2E2B2A"/>
    <ellipse cx="190" cy="260" rx="12" ry="5" fill="#222"/>
  </g>

  <!-- Tail -->
  <g class="elephant-tail">
    <path d="M68 155 Q50 170 54 200 Q56 215 50 228" stroke="#3A3635" stroke-width="4" fill="none" stroke-linecap="round">
      <animate attributeName="d" dur="0.85s" repeatCount="indefinite"
        values="M68 155 Q50 170 54 200 Q56 215 50 228; M68 155 Q42 165 44 198 Q46 218 38 230; M68 155 Q50 170 54 200 Q56 215 50 228" />
    </path>
    <path d="M48 225 Q50 240 44 246 Q54 240 52 225" fill="#1A1817">
      <animate attributeName="d" dur="0.85s" repeatCount="indefinite"
        values="M48 225 Q50 240 44 246 Q54 240 52 225; M36 227 Q38 243 32 248 Q42 242 40 227; M48 225 Q50 240 44 246 Q54 240 52 225" />
    </path>
  </g>

  <!-- Main Body -->
  <ellipse cx="145" cy="165" rx="80" ry="56" fill="#3D3938" />
  <ellipse cx="150" cy="155" rx="66" ry="40" fill="#4A4543" opacity="0.35" />

  <!-- Near Hind Leg -->
  <g class="leg-near-back">
    <animateTransform attributeName="transform" type="rotate"
      values="-12 115 190; 12 115 190; -12 115 190" dur="0.85s" repeatCount="indefinite" />
    <path d="M102 175 Q106 220 108 262 L132 262 Q136 220 138 180 Z" fill="#3D3938"/>
    <rect x="106" y="248" width="26" height="4.5" rx="2" fill="url(#goldPlateGrad)"/>
    <ellipse cx="120" cy="262" rx="14" ry="5.5" fill="#2E2B2A"/>
  </g>

  <!-- Near Front Leg -->
  <g class="leg-near-front">
    <animateTransform attributeName="transform" type="rotate"
      values="12 205 190; -12 205 190; 12 205 190" dur="0.85s" repeatCount="indefinite" />
    <path d="M192 175 Q196 220 198 262 L222 262 Q226 220 228 178 Z" fill="#3D3938"/>
    <rect x="196" y="248" width="26" height="4.5" rx="2" fill="url(#goldPlateGrad)"/>
    <ellipse cx="210" cy="262" rx="14" ry="5.5" fill="#2E2B2A"/>
  </g>

  <!-- Head & Neck -->
  <g class="elephant-head-group">
    <animateTransform attributeName="transform" type="translate"
      values="0 0; 0 -2.5; 0 0; 0 1.5; 0 0" dur="0.85s" repeatCount="indefinite" />
    
    <ellipse cx="225" cy="120" rx="40" ry="38" fill="#3D3938"/>
    <circle cx="216" cy="104" r="20" fill="#443F3E"/>
    <circle cx="236" cy="104" r="20" fill="#443F3E"/>

    <!-- Eye -->
    <ellipse cx="232" cy="116" rx="4" ry="3" fill="#151413"/>
    <circle cx="233" cy="115" r="1.2" fill="#EAE6DF"/>

    <!-- Tusks -->
    <path d="M236 148 Q260 162 278 152 Q284 148 276 144 Q255 145 238 142 Z" fill="url(#tuskGrad)"/>
    <path d="M228 154 Q256 172 284 158 Q290 154 280 148 Q252 152 230 146 Z" fill="url(#tuskGrad)"/>
    <rect x="246" y="152" width="4.5" height="10" rx="1" fill="url(#goldPlateGrad)" transform="rotate(25 246 152)"/>

    <!-- Trunk with natural swinging motion -->
    <path d="M246 130 Q262 155 264 185 Q266 215 258 238 Q255 248 262 248 Q270 248 272 235 Q276 208 273 178 Q270 148 254 125 Z" fill="#3D3938">
      <animate attributeName="d" dur="1.7s" repeatCount="indefinite"
        values="
          M246 130 Q262 155 264 185 Q266 215 258 238 Q255 248 262 248 Q270 248 272 235 Q276 208 273 178 Q270 148 254 125 Z;
          M246 130 Q268 150 274 180 Q278 210 274 230 Q272 240 280 238 Q286 234 284 220 Q284 195 279 170 Q272 142 254 125 Z;
          M246 130 Q258 160 256 190 Q252 220 248 240 Q244 250 252 250 Q260 248 264 235 Q268 208 268 180 Q266 150 254 125 Z;
          M246 130 Q262 155 264 185 Q266 215 258 238 Q255 248 262 248 Q270 248 272 235 Q276 208 273 178 Q270 148 254 125 Z
        " />
    </path>

    <!-- Ear -->
    <g class="elephant-ear">
      <path d="M208 95 Q178 92 182 128 Q186 162 214 154 Q204 135 208 95 Z" fill="#443F3E" stroke="#2B2827" stroke-width="0.8">
        <animate attributeName="d" dur="1.1s" repeatCount="indefinite"
          values="
            M208 95 Q178 92 182 128 Q186 162 214 154 Q204 135 208 95 Z;
            M208 95 Q170 88 174 126 Q178 165 214 154 Q204 135 208 95 Z;
            M208 95 Q178 92 182 128 Q186 162 214 154 Q204 135 208 95 Z
          "/>
      </path>
    </g>

    <!-- Nettipattam (Golden Forehead Caparison) -->
    <path d="M210 92 Q226 78 244 94 L248 135 Q228 142 216 132 Z" fill="url(#goldPlateGrad)" stroke="#B8860B" stroke-width="0.8"/>
    <circle cx="228" cy="94" r="4.5" fill="#D32F2F"/>
    <circle cx="218" cy="98" r="3" fill="#2E7D32"/>
    <circle cx="238" cy="98" r="3" fill="#2E7D32"/>
    <circle cx="228" cy="108" r="2.2" fill="#FFEAA7"/>
    <circle cx="228" cy="116" r="2" fill="#FFEAA7"/>
    <circle cx="228" cy="124" r="1.8" fill="#FFEAA7"/>
  </g>

  <!-- Kambalam (Saddle Blanket) -->
  <g class="elephant-blanket">
    <path d="M95 132 Q150 120 205 130 Q215 158 205 185 Q150 200 95 185 Q85 158 95 132 Z" 
          fill="url(#silkMaroonGrad)" stroke="#D4AF37" stroke-width="2"/>
    <circle cx="150" cy="158" r="9" fill="url(#goldPlateGrad)"/>
    <circle cx="150" cy="158" r="5" fill="#D32F2F"/>
    <!-- Bells -->
    <circle cx="120" cy="190" r="3" fill="url(#goldPlateGrad)"/>
    <circle cx="150" cy="193" r="3.2" fill="url(#goldPlateGrad)"/>
    <circle cx="180" cy="190" r="3" fill="url(#goldPlateGrad)"/>
  </g>

  <!-- Mahout -->
  <g class="mahout-hero">
    <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0; 0 1; 0 0" dur="0.85s" repeatCount="indefinite"/>
    <!-- Legs -->
    <path d="M174 122 Q182 138 186 150" stroke="#7A5432" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <!-- Torso (Kasavu) -->
    <path d="M168 84 Q180 78 190 84 L188 122 Q178 126 170 122 Z" fill="#FDFBF7" stroke="#DDD" stroke-width="0.6"/>
    <path d="M168 86 L188 120" stroke="#D4AF37" stroke-width="2" stroke-linecap="round"/>
    <!-- Head & Red Turban -->
    <circle cx="178" cy="70" r="12" fill="#996942"/>
    <path d="M164 68 Q178 54 192 68 Q194 58 178 54 Q164 58 164 68 Z" fill="#C62828"/>
    <circle cx="178" cy="56" r="3" fill="url(#goldPlateGrad)"/>
    <!-- Moustache -->
    <path d="M176 75 Q184 78 190 73" stroke="#1A1108" stroke-width="2" fill="none" stroke-linecap="round"/>
    <!-- Left Arm -->
    <path d="M172 88 Q182 98 196 102" stroke="#996942" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- Right Arm holding Ankush / Stick -->
    <g class="mahout-arm-ankush">
      <path d="M184 88 Q196 82 208 76" stroke="#996942" stroke-width="4" fill="none" stroke-linecap="round"/>
      <line x1="202" y1="84" x2="228" y2="44" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M228 44 L233 36 L235 40 Q238 46 230 50" stroke="url(#goldPlateGrad)" stroke-width="2" fill="url(#goldPlateGrad)"/>
      <animateTransform attributeName="transform" type="rotate"
        values="0 184 88; -10 184 88; 4 184 88; 0 184 88" dur="1.7s" repeatCount="indefinite"/>
    </g>
  </g>
</svg>
`;
}

/**
 * Returns a cartoon elephant dung pile
 */
function getPoopPileHtml(): string {
  return `
  <div class="poop-pile-inner">
    <svg viewBox="0 0 36 28" class="poop-graphic" width="30" height="24">
      <ellipse cx="18" cy="24" rx="14" ry="3.5" fill="rgba(60, 40, 20, 0.4)"/>
      <ellipse cx="13" cy="20" rx="8" ry="5.5" fill="#5D4037"/>
      <ellipse cx="23" cy="20" rx="8" ry="5.5" fill="#6D4C41"/>
      <ellipse cx="18" cy="15" rx="7.5" ry="5" fill="#795548"/>
      <ellipse cx="18" cy="10" rx="4.5" ry="3" fill="#8D6E63"/>
      <path d="M16 9 Q18 5 21 8" fill="#8D6E63"/>
    </svg>
    <div class="poop-steam-puff">♨️</div>
  </div>
`;
}

/**
 * Synthesizes an authentic elephant trumpet sound using Web Audio API
 */
function playElephantTrumpetSound() {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Master volume
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.32, now);
    masterGain.connect(ctx.destination);

    // Bandpass formant filter for brassy elephant timbre
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(700, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.25);
    filter.frequency.exponentialRampToValueAtTime(550, now + 1.1);
    filter.Q.value = 3.2;
    filter.connect(masterGain);

    // Oscillator 1: Main pitch sweep
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(320, now);
    osc1.frequency.exponentialRampToValueAtTime(720, now + 0.22);
    osc1.frequency.exponentialRampToValueAtTime(680, now + 0.6);
    osc1.frequency.exponentialRampToValueAtTime(240, now + 1.25);

    // Oscillator 2: Slightly detuned harmonic
    const osc2 = ctx.createOscillator();
    osc2.type = 'sawtooth';
    osc2.detune.setValueAtTime(12, now);
    osc2.frequency.setValueAtTime(320, now);
    osc2.frequency.exponentialRampToValueAtTime(720, now + 0.22);
    osc2.frequency.exponentialRampToValueAtTime(680, now + 0.6);
    osc2.frequency.exponentialRampToValueAtTime(240, now + 1.25);

    // Vibrato LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(13, now);
    lfoGain.gain.setValueAtTime(28, now);
    lfo.connect(osc1.frequency);
    lfo.connect(osc2.frequency);

    // Amplitude envelope
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.exponentialRampToValueAtTime(0.75, now + 0.12);
    env.gain.setValueAtTime(0.65, now + 0.65);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.28);

    osc1.connect(env);
    osc2.connect(env);
    env.connect(filter);

    lfo.start(now);
    osc1.start(now);
    osc2.start(now);

    lfo.stop(now + 1.3);
    osc1.stop(now + 1.3);
    osc2.stop(now + 1.3);
  } catch (err) {
    console.warn('AudioContext error:', err);
  }
}

export function renderHome() {
  const appDiv = document.getElementById('app')!;
  
  const festivals = dbService.getFestivals().slice(0, 3);
  const elephants = dbService.getElephants().filter(e => e.isVerified).slice(0, 3);
  const accessories = dbService.getAccessories().filter(a => a.isVerified).slice(0, 3);

  const festivalsHtml = festivals.map(fest => `
    <div class="card minimal-card">
      <div class="card-img-wrapper">
        <img src="${resolveUrl(fest.imageUrl)}" alt="${fest.name}" class="card-img" />
        <span class="badge-status">${fest.status.toUpperCase()}</span>
      </div>
      <div class="card-content">
        <h3 class="card-item-title">${fest.name}</h3>
        <p class="card-location">📍 ${fest.temple?.name} • ${fest.temple?.district}</p>
        <p class="card-desc">${fest.description.substring(0, 95)}...</p>
        <div class="card-footer-clean">
          <span class="card-date">
            📅 ${new Date(fest.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – 
            ${new Date(fest.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          <a href="/festivals" class="card-link-btn">Details &rarr;</a>
        </div>
      </div>
    </div>
  `).join('');

  const elephantsHtml = elephants.map(e => `
    <div class="card minimal-card">
      <div class="card-img-wrapper" style="position: relative;">
        <img src="${resolveUrl(e.imageUrl)}" alt="${e.name}" class="card-img" />
        <span class="badge-status badge-gold">📍 ${e.district || 'Kerala'}</span>
      </div>
      <div class="card-content">
        <h3 class="card-item-title">${e.name}</h3>
        <p class="card-location">🐘 ${e.gender === 'Female' ? 'Female' : 'Tusker'} • ${e.age} yrs • ${e.height} cm</p>
        <p class="card-desc">${e.history.substring(0, 95)}...</p>
        <div class="card-footer-clean">
          <span class="card-custodian" title="${e.presentCustodian || e.registrationNumber}">
            🏛️ ${e.presentCustodian || e.registrationNumber}
          </span>
          <a href="/elephants/${e.id}" class="card-link-btn">Profile &rarr;</a>
        </div>
      </div>
    </div>
  `).join('');

  const accessoriesHtml = accessories.map(a => `
    <div class="card minimal-card">
      <div class="card-img-wrapper">
        <img src="${resolveUrl(a.imageUrl)}" alt="${a.name}" class="card-img" />
        <span class="badge-status badge-green">${a.category}</span>
      </div>
      <div class="card-content">
        <h3 class="card-item-title">${a.name}</h3>
        <p class="card-desc" style="min-height: 48px;">${a.description.substring(0, 95)}...</p>
        <div class="card-footer-clean">
          <span class="card-price">₹${a.rentalPrice}<small>/day</small></span>
          <a href="/accessories/${a.id}" class="card-link-btn">Rent &rarr;</a>
        </div>
      </div>
    </div>
  `).join('');

  const html = `
    <div class="home-page minimal-home">
      
      <!-- HERO SECTION: Clean & Traditional -->
      <section class="hero-section minimal-hero">
        <div class="hero-container hero-grid-container">
          
          <!-- Left: Title, Intro & Actions -->
          <div class="hero-content hero-left-col">
            <span class="hero-kerala-tag">KERALA TEMPLE FESTIVAL DIRECTORY</span>
            <h1 class="hero-heading">
              POORAM CONNECT
            </h1>
            <p class="hero-subtext">
              The official centralized state ecosystem for temple festival planning, 
              majestic elephant bookings, and traditional festival accessory rentals.
            </p>

            <div class="hero-buttons">
              <a href="/festivals" class="btn btn-primary">
                Explore Festivals &rarr;
              </a>
              <a href="/elephants" class="btn btn-secondary">
                Gajaraja Directory
              </a>
              <a href="/login" class="btn btn-minimal-login">
                Portal Login
              </a>
            </div>

            <!-- Stats -->
            <div class="hero-mini-stats">
              <div class="mini-stat">
                <span class="stat-num">50+</span>
                <span class="stat-lbl">Poorams</span>
              </div>
              <div class="mini-stat-sep"></div>
              <div class="mini-stat">
                <span class="stat-num">200+</span>
                <span class="stat-lbl">Elephants</span>
              </div>
              <div class="mini-stat-sep"></div>
              <div class="mini-stat">
                <span class="stat-num">1,500+</span>
                <span class="stat-lbl">Ornaments</span>
              </div>
            </div>
          </div>
          
          <!-- Right: 3D Elephant Card -->
          <div class="hero-image hero-right-col">
            <div class="hero-3d-wrapper">
              <div class="hero-3d-card">
                <img src="${resolveUrl('/assets/festivals/elephant_3d.jpg')}" alt="Pooram Elephant" class="hero-3d-img" />
                <div class="hero-3d-caption">
                  <h4>Majestic Tuskers</h4>
                  <p>Centralized Devaswom Registry &amp; Health Verification</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      <!-- ============================================================ -->
      <!-- WALKING ELEPHANT STRIP: Sleek, Delightful, Interactive Sound -->
      <!-- ============================================================ -->
      <section class="elephant-strip-section">
        <div class="hero-container strip-header-flex">
          <div class="strip-title">
            <span>🐘 Pooram Procession</span>
          </div>
          <div class="strip-controls">
            <button id="btn-sound-trumpet" class="btn-trumpet-sound" title="Click to hear elephant trumpet!">
              🔊 Sound Trumpet
            </button>
          </div>
        </div>

        <div class="elephant-strip-ground" id="procession-ground">
          <!-- Poop trail -->
          <div id="procession-poop-trail" class="procession-poop-trail"></div>

          <!-- Walking Elephant -->
          <div id="walking-procession-elephant" class="walking-procession-elephant" title="Click me to make elephant sound!">
            <div id="elephant-speech-bubble" class="elephant-speech-bubble">
              🐘 PAWOOO!
            </div>
            ${getTraditionalElephantSvg()}
          </div>
        </div>
      </section>

      <!-- 3-PILLAR ROLES: Minimal & Clean -->
      <section class="section-roles">
        <div class="container">
          <div class="section-title-clean text-center">
            <h2>A Digital Gateway to Kerala's Heritage</h2>
            <p>Bridging temple committees, elephant custodians, and traditional artisans</p>
          </div>

          <div class="roles-grid">
            <div class="card role-card">
              <span class="role-icon">🕌</span>
              <h3>Festival Committees</h3>
              <p>Register temple schedules, manage Melam timings, book verified elephants, and contract rental items.</p>
              <a href="/register?role=committee" class="role-link">Register Committee &rarr;</a>
            </div>

            <div class="card role-card featured-role">
              <span class="role-icon">🐘</span>
              <h3>Elephant Owners</h3>
              <p>List certified tuskers, maintain veterinary fitness certificates, and manage digital bookings.</p>
              <a href="/register?role=elephant_owner" class="role-link">Register as Owner &rarr;</a>
            </div>

            <div class="card role-card">
              <span class="role-icon">☂️</span>
              <h3>Accessory Artisans</h3>
              <p>List traditional Nettipattam ornaments, Muthukuda umbrellas, and Chenda percussion equipment.</p>
              <a href="/register?role=accessory_owner" class="role-link">Register as Artisan &rarr;</a>
            </div>
          </div>
        </div>
      </section>

      <div class="container"><hr class="minimal-divider" /></div>

      <!-- FEATURED FESTIVALS -->
      <section class="section-catalog">
        <div class="container">
          <div class="section-header-row">
            <div>
              <h2>Featured Poorams &amp; Velas</h2>
              <p class="section-subtext">Upcoming temple celebrations across Kerala</p>
            </div>
            <a href="/festivals" class="view-all-link">View All Festivals &rarr;</a>
          </div>
          <div class="card-grid">
            ${festivalsHtml}
          </div>
        </div>
      </section>

      <div class="container"><hr class="minimal-divider" /></div>

      <!-- MAJESTIC ELEPHANTS -->
      <section class="section-catalog">
        <div class="container">
          <div class="section-header-row">
            <div>
              <h2>Majestic Elephants</h2>
              <p class="section-subtext">Devaswom certified and health-screened temple tuskers</p>
            </div>
            <a href="/elephants" class="view-all-link">Browse All Elephants &rarr;</a>
          </div>
          <div class="card-grid">
            ${elephantsHtml}
          </div>
        </div>
      </section>

      <div class="container"><hr class="minimal-divider" /></div>

      <!-- ACCESSORIES CATALOG -->
      <section class="section-catalog" style="padding-bottom: 70px;">
        <div class="container">
          <div class="section-header-row">
            <div>
              <h2>Traditional Ornaments &amp; Rentals</h2>
              <p class="section-subtext">Authentic Kudamattom decorations, Chenda sets, and crafts</p>
            </div>
            <a href="/accessories" class="view-all-link">View All Accessories &rarr;</a>
          </div>
          <div class="card-grid">
            ${accessoriesHtml}
          </div>
        </div>
      </section>

    </div>
  `;

  appDiv.innerHTML = renderLayout(html, '/');
  setupLayoutEvents();
  initProcessionElephantAnimation();
}

/** Global animation ID tracker */
let currentAnimationId: number | null = null;

/**
 * Initializes the walking elephant with poop trail & interactive trumpet sound
 */
function initProcessionElephantAnimation() {
  if (currentAnimationId !== null) {
    cancelAnimationFrame(currentAnimationId);
    currentAnimationId = null;
  }

  const ground = document.getElementById('procession-ground');
  const elephant = document.getElementById('walking-procession-elephant');
  const poopTrail = document.getElementById('procession-poop-trail');
  const speechBubble = document.getElementById('elephant-speech-bubble');
  const btnSound = document.getElementById('btn-sound-trumpet');

  if (!ground || !elephant || !poopTrail) return;

  const trackGround = ground;
  const walkElephant = elephant;
  const walkPoopTrail = poopTrail;

  // Animation state
  let posX = -80;
  let direction: 1 | -1 = 1;
  const speed = 1.0;
  let poopTimer = 0;
  const poopInterval = 260; // Drops poop periodically
  let frameCount = 0;

  function animate() {
    const groundWidth = trackGround.offsetWidth;
    const elephantWidth = 190;

    posX += speed * direction;

    // Bounce and reverse
    if (direction === 1 && posX > groundWidth - 80) {
      direction = -1;
    } else if (direction === -1 && posX < -50) {
      direction = 1;
    }

    const bobY = Math.sin(frameCount * 0.08) * 3;
    walkElephant.style.transform = `translateX(${posX}px) translateY(${bobY}px) scaleX(${direction})`;

    // Poop drop
    poopTimer++;
    if (poopTimer >= poopInterval) {
      poopTimer = 0;
      const poopX = direction === 1 ? posX + 30 : posX + elephantWidth - 50;
      dropProcessionPoop(poopX, walkPoopTrail);
    }

    frameCount++;
    currentAnimationId = requestAnimationFrame(animate);
  }

  currentAnimationId = requestAnimationFrame(animate);

  // Trigger sound when clicking the button
  if (btnSound) {
    btnSound.addEventListener('click', () => {
      triggerTrumpetAction(walkElephant, speechBubble);
    });
  }

  // Trigger sound when clicking the elephant directly
  walkElephant.addEventListener('click', () => {
    triggerTrumpetAction(walkElephant, speechBubble);
  });
}

/** Play elephant sound & trigger lively trumpet shake */
function triggerTrumpetAction(elephant: HTMLElement, bubble: HTMLElement | null) {
  playElephantTrumpetSound();

  if (bubble) {
    bubble.classList.add('bubble-active');
    setTimeout(() => {
      bubble.classList.remove('bubble-active');
    }, 2000);
  }

  elephant.classList.add('elephant-trumpeting');
  setTimeout(() => {
    elephant.classList.remove('elephant-trumpeting');
  }, 1000);
}

/** Drop a cartoon elephant poop pile */
function dropProcessionPoop(x: number, poopTrail: HTMLElement) {
  const poopEl = document.createElement('div');
  poopEl.className = 'procession-poop-drop';
  poopEl.innerHTML = getPoopPileHtml();
  poopEl.style.left = `${Math.max(10, x)}px`;
  poopTrail.appendChild(poopEl);

  requestAnimationFrame(() => {
    poopEl.classList.add('poop-landed');
  });

  // Dissolve after 10 seconds
  setTimeout(() => {
    poopEl.classList.add('poop-evaporating');
    setTimeout(() => {
      if (poopEl.parentNode) {
        poopEl.parentNode.removeChild(poopEl);
      }
    }, 1800);
  }, 10000);
}
