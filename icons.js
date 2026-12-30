/* 3D game icons (Microsoft Fluent Emoji), clean button icons (Phosphor) and a win celebration */
(() => {
  const base = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/';
  const art = {"Tic Tac Toe": "assets/Cross%20mark/3D/cross_mark_3d.png", "Rock Paper Scissors": "assets/Raised%20fist/Default/3D/raised_fist_3d_default.png", "Connect Four": "assets/Red%20circle/3D/red_circle_3d.png", "Bingo": "assets/Bullseye/3D/bullseye_3d.png", "Draw": "assets/Artist%20palette/3D/artist_palette_3d.png", "Dots and Boxes": "assets/Black%20square%20button/3D/black_square_button_3d.png", "Memory Match": "assets/Revolving%20hearts/3D/revolving_hearts_3d.png", "Truth or Dare": "assets/Kiss%20mark/3D/kiss_mark_3d.png", "How Well Do You Know Me": "assets/Sparkling%20heart/3D/sparkling_heart_3d.png", "Would You Rather": "assets/Thinking%20face/3D/thinking_face_3d.png", "Snakes and Ladders": "assets/Snake/3D/snake_3d.png", "Love Battleship": "assets/Ship/3D/ship_3d.png", "Air Hockey": "assets/Ice%20hockey/3D/ice_hockey_3d.png", "Five in a Row": "assets/Black%20circle/3D/black_circle_3d.png", "Reaction Tap": "assets/High%20voltage/3D/high_voltage_3d.png", "Checkers": "assets/Crown/3D/crown_3d.png"};
  document.querySelectorAll('.gm').forEach(tile => {
    const src = art[tile.lastChild.textContent.trim()], span = tile.querySelector('span');
    if (!src) return;
    const img = new Image();
    img.alt = '';
    img.onload = () => span.replaceChildren(img); /* the old emoji stays if the picture cannot load */
    img.src = base + src;
  });

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/fill/style.css';
  link.onload = () => document.fonts.load('20px "Phosphor-Fill"').then(f => {
    if (!f.length) return; /* keep the emoji buttons if the icon font fails */
    const icon = n => '<i class="ph-fill ph-' + n + '"></i>';
    const paint = () => {
      $('#mic').innerHTML = icon($('#mic').classList.contains('off') ? 'microphone-slash' : 'microphone');
      $('#spk').innerHTML = icon($('#spk').classList.contains('off') ? 'speaker-slash' : 'speaker-high');
    };
    const oldMic = window.tm, oldSpk = window.ts;
    window.tm = () => { oldMic(); paint(); };
    window.ts = () => { oldSpk(); paint(); };
    paint();
    $('#back').innerHTML = icon('squares-four') + ' Menu';
    $('#endb').innerHTML = icon('phone-disconnect') + ' End';
  });
  document.head.appendChild(link);

  const party = () => {
    for (let i = 0; i < 40; i++) {
      const h = document.createElement('i');
      h.className = 'confetti';
      h.textContent = ['\u2665', '\u2726', '\u25cf'][i % 3];
      h.style.cssText = 'left:' + Math.random() * 100 + '%;color:hsl(' + Math.random() * 360 + ' 90% 65%);animation-delay:' + Math.random() * .6 + 's';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 3200);
    }
    if (navigator.vibrate) navigator.vibrate([80, 60, 160]);
  };
  document.querySelectorAll('.st').forEach(el => {
    let had = false;
    new MutationObserver(() => {
      const won = el.textContent.includes('You win');
      if (won && !had) party();
      had = won;
    }).observe(el, { childList: true });
  });
})();