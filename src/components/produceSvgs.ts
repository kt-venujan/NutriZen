// Custom hand-built SVG illustrations (fruits, vegetables, leaves, protein)
// used as textures for the Three.js scene.

const toUri = (body: string, w = 256, h = 256) =>
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 256 256" fill="none">${body}</svg>`
  );

const apple = toUri(`
  <defs>
    <radialGradient id="a" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ff7a6b"/><stop offset=".55" stop-color="#e02b2b"/><stop offset="1" stop-color="#9d1414"/></radialGradient>
    <linearGradient id="al" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9be043"/><stop offset="1" stop-color="#3f8a1f"/></linearGradient>
  </defs>
  <path d="M128 70c-18-14-62-12-72 32-10 46 22 100 52 100 12 0 14-6 20-6s8 6 20 6c30 0 62-54 52-100-10-44-54-46-72-32z" fill="url(#a)"/>
  <path d="M128 70c0-18 6-34 18-46" stroke="#5b3a1a" stroke-width="9" stroke-linecap="round"/>
  <path d="M138 52c18-22 48-18 56-8-8 20-38 28-56 8z" fill="url(#al)"/>
  <ellipse cx="92" cy="110" rx="12" ry="22" fill="#fff" opacity=".28" transform="rotate(20 92 110)"/>
`);

const orange = toUri(`
  <defs>
    <radialGradient id="o" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffc766"/><stop offset=".6" stop-color="#f28a12"/><stop offset="1" stop-color="#c25a00"/></radialGradient>
  </defs>
  <circle cx="128" cy="140" r="82" fill="url(#o)"/>
  <circle cx="102" cy="112" r="2.5" fill="#c25a00" opacity=".5"/><circle cx="150" cy="124" r="2.5" fill="#c25a00" opacity=".5"/><circle cx="120" cy="164" r="2.5" fill="#c25a00" opacity=".5"/><circle cx="162" cy="164" r="2.5" fill="#c25a00" opacity=".5"/><circle cx="88" cy="150" r="2.5" fill="#c25a00" opacity=".5"/>
  <path d="M128 60c14-4 30 2 38 14-14 10-34 8-38-14z" fill="#4f9e25"/>
  <path d="M126 62v14" stroke="#3a7a18" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="96" cy="108" rx="14" ry="22" fill="#fff" opacity=".25" transform="rotate(25 96 108)"/>
`);

const banana = toUri(`
  <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe566"/><stop offset="1" stop-color="#f2b705"/></linearGradient></defs>
  <path d="M52 70c8 64 54 116 128 112 22-1 40-8 48-16-6-6-16-6-28-2-62 14-98-34-106-106-2-10-14-12-20-2-8 4-22 6-22 14z" fill="url(#b)"/>
  <path d="M52 70c-2-14 4-28 14-34l10 10c-6 8-6 16-4 26z" fill="#7a5a1c"/>
  <path d="M226 166c6-4 10-2 10 6-6 4-12 4-16 0z" fill="#5b3f12"/>
  <path d="M70 90c10 46 40 84 92 92" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
`);

const carrot = toUri(`
  <defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffa13d"/><stop offset="1" stop-color="#e2620a"/></linearGradient></defs>
  <path d="M168 84c-52 6-96 68-108 148 80-12 142-56 148-108-2-20-14-36-40-40z" fill="url(#c)"/>
  <path d="M96 150l30-8M84 184l30-8M122 120l26-6M70 206l24-6" stroke="#b84a05" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="M174 86c-6-26 4-50 22-64 8 18 2 44-12 64z" fill="#58a526"/>
  <path d="M186 98c14-20 40-32 62-30-6 22-30 40-58 38z" fill="#3f8a1f"/>
  <path d="M164 84c-24-16-34-40-30-60 20 6 36 26 38 56z" fill="#7bc13a"/>
`);

const tomato = toUri(`
  <defs><radialGradient id="t" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ff6a5a"/><stop offset=".6" stop-color="#e3261f"/><stop offset="1" stop-color="#a30f0f"/></radialGradient></defs>
  <path d="M128 78c-48-18-94 12-90 66 4 50 44 78 90 78s86-28 90-78c4-54-42-84-90-66z" fill="url(#t)"/>
  <path d="M128 82l-30-18 12 24-32 4 26 16-14 20 36-14 8 22 8-22 36 14-14-20 26-16-32-4 12-24z" fill="#4f9e25"/>
  <ellipse cx="88" cy="130" rx="12" ry="22" fill="#fff" opacity=".28" transform="rotate(20 88 130)"/>
`);

const broccoli = toUri(`
  <defs><radialGradient id="g" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#7fc93f"/><stop offset="1" stop-color="#2f7a1c"/></radialGradient></defs>
  <path d="M112 150h32l8 80h-48z" fill="#8bc34a"/>
  <path d="M112 150h32l4 36h-40z" fill="#6fa832"/>
  <circle cx="82" cy="110" r="38" fill="url(#g)"/><circle cx="128" cy="86" r="46" fill="url(#g)"/><circle cx="176" cy="112" r="38" fill="url(#g)"/><circle cx="104" cy="140" r="30" fill="url(#g)"/><circle cx="154" cy="142" r="30" fill="url(#g)"/>
  <circle cx="108" cy="72" r="5" fill="#a6dd5f" opacity=".6"/><circle cx="148" cy="96" r="5" fill="#a6dd5f" opacity=".6"/><circle cx="80" cy="100" r="5" fill="#a6dd5f" opacity=".6"/>
`);

const leaf = toUri(`
  <defs><linearGradient id="l" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2e7d32"/><stop offset=".6" stop-color="#66b82f"/><stop offset="1" stop-color="#a7e04a"/></linearGradient></defs>
  <path d="M40 216C40 110 110 40 224 32c4 108-62 184-160 190z" fill="url(#l)"/>
  <path d="M46 214C86 150 140 98 214 44" stroke="#e9f9d0" stroke-width="5" stroke-linecap="round"/>
  <path d="M96 168l36-6M120 138l40-10M148 108l34-12M82 188l8 24" stroke="#e9f9d0" stroke-width="3" stroke-linecap="round" opacity=".7"/>
`);

const leafDark = toUri(`
  <defs><linearGradient id="l" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1b5e20"/><stop offset="1" stop-color="#4caf50"/></linearGradient></defs>
  <path d="M30 128C60 56 140 28 226 54 200 130 130 190 30 128z" fill="url(#l)"/>
  <path d="M34 128C90 110 150 92 220 58" stroke="#d7f2c0" stroke-width="5" stroke-linecap="round"/>
`);

const almond = toUri(`
  <defs><linearGradient id="n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#9a6030"/></linearGradient></defs>
  <path d="M128 36c46 30 66 90 40 150-12 28-40 38-56 28-28-18-44-60-34-104 8-34 28-56 50-74z" fill="url(#n)"/>
  <path d="M128 52c24 38 28 88 8 140" stroke="#7a4a22" stroke-width="5" stroke-linecap="round" opacity=".5"/>
`);

const drumstick = toUri(`
  <defs><radialGradient id="d" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#f2a65a"/><stop offset=".6" stop-color="#d77a2a"/><stop offset="1" stop-color="#9a4d12"/></radialGradient></defs>
  <path d="M160 40c44 0 70 38 58 74-10 30-40 44-66 36l-34 34-18-18 34-34c-12-26-2-62 26-80 6-8 12-12 20-12z" fill="url(#d)"/>
  <path d="M98 150l-44 44c-8-2-14 4-14 12s8 14 16 10c4 8 14 10 20 4s4-14-2-18l44-44z" fill="#f6eedd"/>
  <ellipse cx="172" cy="78" rx="14" ry="24" fill="#fff" opacity=".28" transform="rotate(30 172 78)"/>
  <circle cx="200" cy="108" r="3" fill="#8a3f0a" opacity=".6"/><circle cx="170" cy="120" r="3" fill="#8a3f0a" opacity=".6"/>
`);

export const flyingSprites = [
  apple,
  orange,
  banana,
  carrot,
  tomato,
  broccoli,
  leaf,
  leafDark,
  leaf,
  almond,
];

export const proteinSprites = { drumstick };
