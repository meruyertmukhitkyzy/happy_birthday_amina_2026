/* PARTY DECORATION — original vector illustration.
 * Every balloon, paper flag, letter and star is an SVG element.
 * This inserts the SVG directly in the page to keep its original size,
 * shadows and layout. Edit this file only if you want to redraw the decor.
 * SVG coordinates use the 300 × 500 viewBox.
 */
const partyDecor = `
<svg xmlns="http://www.w3.org/2000/svg" class="party-decor" viewBox="0 0 300 500" role="img" aria-label="Amina, Happy Birthday! 2026, handmade paper garlands and balloons">
  <defs>
    <radialGradient id="roseBalloon" cx="30%" cy="22%" r="78%">
      <stop stop-color="#ffddd5"/>
      <stop offset=".48" stop-color="#efacae"/>
      <stop offset="1" stop-color="#c77483"/>
    </radialGradient>
    <radialGradient id="creamBalloon" cx="30%" cy="22%" r="80%">
      <stop stop-color="#fff9e6"/>
      <stop offset=".6" stop-color="#f3dfb2"/>
      <stop offset="1" stop-color="#d7b787"/>
    </radialGradient>
    <linearGradient id="goldStar" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#fff4b7"/>
      <stop offset=".28" stop-color="#c29138"/>
      <stop offset=".48" stop-color="#fff0a1"/>
      <stop offset=".72" stop-color="#b0802b"/>
      <stop offset="1" stop-color="#edc76e"/>
    </linearGradient>
    <filter id="paperShadow" x="-30%" y="-30%" width="170%" height="180%">
      <feDropShadow dx="1.5" dy="2.5" stdDeviation="1.2" flood-color="#764734" flood-opacity=".32"/>
    </filter>
  </defs>
  <g transform="translate(31 21) rotate(-12)">
    <ellipse rx="19" ry="26" fill="url(#roseBalloon)" filter="url(#paperShadow)"/>
    <ellipse cx="-6.84" cy="-9.88" rx="3.8000000000000003" ry="6.24" fill="#fff9ec" opacity=".37" transform="rotate(-20)"/>
    <path d="M-3 31 L0 25 L4 31 Z" fill="#d5a28d"/>
    <path d="M0 31 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#fff0d4" stroke-width="2" opacity=".9"/>
    <path d="M0 31 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#99734f" stroke-width=".45" opacity=".6"/>
  </g>
  <g transform="translate(100 7) rotate(8)">
    <ellipse rx="21" ry="28" fill="url(#roseBalloon)" filter="url(#paperShadow)"/>
    <ellipse cx="-7.56" cy="-10.64" rx="4.2" ry="6.72" fill="#fff9ec" opacity=".37" transform="rotate(-20)"/>
    <path d="M-3 33 L0 27 L4 33 Z" fill="#d5a28d"/>
    <path d="M0 33 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#fff0d4" stroke-width="2" opacity=".9"/>
    <path d="M0 33 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#99734f" stroke-width=".45" opacity=".6"/>
  </g>
  <g transform="translate(158 34) rotate(-8)">
    <ellipse rx="17" ry="23" fill="url(#creamBalloon)" filter="url(#paperShadow)"/>
    <ellipse cx="-6.12" cy="-8.74" rx="3.4000000000000004" ry="5.52" fill="#fff9ec" opacity=".37" transform="rotate(-20)"/>
    <path d="M-3 28 L0 22 L4 28 Z" fill="#d5a28d"/>
    <path d="M0 28 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#fff0d4" stroke-width="2" opacity=".9"/>
    <path d="M0 28 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#99734f" stroke-width=".45" opacity=".6"/>
  </g>
  <g transform="translate(227 12) rotate(14)">
    <ellipse rx="23" ry="29" fill="url(#roseBalloon)" filter="url(#paperShadow)"/>
    <ellipse cx="-8.28" cy="-11.02" rx="4.6000000000000005" ry="6.96" fill="#fff9ec" opacity=".37" transform="rotate(-20)"/>
    <path d="M-3 34 L0 28 L4 34 Z" fill="#d5a28d"/>
    <path d="M0 34 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#fff0d4" stroke-width="2" opacity=".9"/>
    <path d="M0 34 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#99734f" stroke-width=".45" opacity=".6"/>
  </g>
  <g transform="translate(281 47) rotate(11)">
    <ellipse rx="19" ry="25" fill="url(#roseBalloon)" filter="url(#paperShadow)"/>
    <ellipse cx="-6.84" cy="-9.5" rx="3.8000000000000003" ry="6.0" fill="#fff9ec" opacity=".37" transform="rotate(-20)"/>
    <path d="M-3 30 L0 24 L4 30 Z" fill="#d5a28d"/>
    <path d="M0 30 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#fff0d4" stroke-width="2" opacity=".9"/>
    <path d="M0 30 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#99734f" stroke-width=".45" opacity=".6"/>
  </g>
  <g transform="translate(56 83) rotate(7)">
    <ellipse rx="15" ry="20" fill="url(#creamBalloon)" filter="url(#paperShadow)"/>
    <ellipse cx="-5.3999999999999995" cy="-7.6" rx="3.0" ry="4.8" fill="#fff9ec" opacity=".37" transform="rotate(-20)"/>
    <path d="M-3 25 L0 19 L4 25 Z" fill="#d5a28d"/>
    <path d="M0 25 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#fff0d4" stroke-width="2" opacity=".9"/>
    <path d="M0 25 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#99734f" stroke-width=".45" opacity=".6"/>
  </g>
  <g transform="translate(250 91) rotate(-9)">
    <ellipse rx="16" ry="22" fill="url(#creamBalloon)" filter="url(#paperShadow)"/>
    <ellipse cx="-5.76" cy="-8.36" rx="3.2" ry="5.279999999999999" fill="#fff9ec" opacity=".37" transform="rotate(-20)"/>
    <path d="M-3 27 L0 21 L4 27 Z" fill="#d5a28d"/>
    <path d="M0 27 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#fff0d4" stroke-width="2" opacity=".9"/>
    <path d="M0 27 c-13 12 13 14 0 26 s13 15 0 28 s11 14 -1 25" fill="none" stroke="#99734f" stroke-width=".45" opacity=".6"/>
  </g>
  <path d="M-8 76 Q70 155 145 99 Q227 181 309 99" fill="none" stroke="#815f52" stroke-width="1.2"/>
  <g transform="translate(-3.0 81.0) rotate(44.3)">
    <path d="M-9 0 H9 L0 24 Z" fill="#503e73" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(16.0 97.5) rotate(37.1)">
    <path d="M-9 0 H9 L0 24 Z" fill="#91a067" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(35.0 109.7) rotate(28.2)">
    <path d="M-9 0 H9 L0 24 Z" fill="#a9b97b" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(54.0 117.9) rotate(17.6)">
    <path d="M-9 0 H9 L0 24 Z" fill="#a14548" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(73.0 121.8) rotate(5.6)">
    <path d="M-9 0 H9 L0 24 Z" fill="#823e78" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(92.0 121.6) rotate(-6.9)">
    <path d="M-9 0 H9 L0 24 Z" fill="#d97c42" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(111.0 117.2) rotate(-18.8)">
    <path d="M-9 0 H9 L0 24 Z" fill="#4e537f" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(130.0 108.7) rotate(-29.2)">
    <path d="M-9 0 H9 L0 24 Z" fill="#98a56b" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(149.0 102.9) rotate(43.6)">
    <path d="M-9 0 H9 L0 24 Z" fill="#503e73" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(168.0 118.8) rotate(35.7)">
    <path d="M-9 0 H9 L0 24 Z" fill="#91a067" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(187.0 130.2) rotate(26.0)">
    <path d="M-9 0 H9 L0 24 Z" fill="#a9b97b" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(206.0 137.3) rotate(14.4)">
    <path d="M-9 0 H9 L0 24 Z" fill="#a14548" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(225.0 140.0) rotate(1.4)">
    <path d="M-9 0 H9 L0 24 Z" fill="#823e78" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(244.0 138.2) rotate(-11.7)">
    <path d="M-9 0 H9 L0 24 Z" fill="#d97c42" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(263.0 132.1) rotate(-23.7)">
    <path d="M-9 0 H9 L0 24 Z" fill="#4e537f" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(282.0 121.6) rotate(-33.9)">
    <path d="M-9 0 H9 L0 24 Z" fill="#98a56b" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(301.0 106.6) rotate(-42.1)">
    <path d="M-9 0 H9 L0 24 Z" fill="#503e73" filter="url(#paperShadow)"/>
  </g>
  <g transform="translate(-12.0 107.0) rotate(33.3)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#cc7a86" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(11.1 115.4) rotate(6.4)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="8" fill="none" stroke="#e5bd52" stroke-width="7"/>
    <path d="M-11 -3 Q0 -8 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(34.1 123.0) rotate(29.7)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#91aab3" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(57.2 129.0) rotate(-0.8)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="8" fill="none" stroke="#b76a7b" stroke-width="7"/>
    <path d="M-11 -3 Q0 -8 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(80.3 132.7) rotate(19.0)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#f2d5a4" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(103.4 133.7) rotate(-14.6)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="8" fill="none" stroke="#cc7a86" stroke-width="7"/>
    <path d="M-11 -3 Q0 -8 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(126.4 131.3) rotate(3.0)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#e5bd52" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(149.5 125.5) rotate(-31.3)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="8" fill="none" stroke="#91aab3" stroke-width="7"/>
    <path d="M-11 -3 Q0 -8 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(172.6 116.1) rotate(-13.0)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#b76a7b" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(195.6 103.1) rotate(-45.4)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="8" fill="none" stroke="#f2d5a4" stroke-width="7"/>
    <path d="M-11 -3 Q0 -8 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(218.7 86.9) rotate(-24.5)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#cc7a86" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(241.8 67.8) rotate(-54.3)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="8" fill="none" stroke="#e5bd52" stroke-width="7"/>
    <path d="M-11 -3 Q0 -8 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(264.9 46.5) rotate(-30.9)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#91aab3" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(287.9 23.7) rotate(-58.4)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="8" fill="none" stroke="#b76a7b" stroke-width="7"/>
    <path d="M-11 -3 Q0 -8 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <g transform="translate(311.0 0.0) rotate(-32.9)" filter="url(#paperShadow)">
    <ellipse rx="14" ry="5.5" fill="none" stroke="#f2d5a4" stroke-width="7"/>
    <path d="M-11 -3 Q0 -5 11 -3" fill="none" stroke="#fff4cc" opacity=".35" stroke-width="1.4"/>
  </g>
  <path d="M8 150 Q145 250 292 146" fill="none" stroke="#b08a48" stroke-width=".85"/>
  <polygon points="0.00,-7.13 1.80,-2.48 6.78,-2.20 2.92,0.95 4.19,5.77 0.00,3.07 -4.19,5.77 -2.92,0.95 -6.78,-2.20 -1.80,-2.48" transform="translate(8.0 150.0) rotate(0)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.12 2.05,-2.83 7.72,-2.51 3.32,1.08 4.77,6.57 0.00,3.49 -4.77,6.57 -3.32,1.08 -7.72,-2.51 -2.05,-2.83" transform="translate(29.1 164.2) rotate(-10)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.28 1.33,-1.84 5.02,-1.63 2.16,0.70 3.10,4.27 0.00,2.27 -3.10,4.27 -2.16,0.70 -5.02,-1.63 -1.33,-1.84" transform="translate(50.4 175.9) rotate(-3)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.69 1.94,-2.68 7.32,-2.38 3.15,1.02 4.52,6.22 0.00,3.31 -4.52,6.22 -3.15,1.02 -7.32,-2.38 -1.94,-2.68" transform="translate(71.8 185.3) rotate(7)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.85 1.48,-2.04 5.57,-1.81 2.39,0.78 3.44,4.74 0.00,2.52 -3.44,4.74 -2.39,0.78 -5.57,-1.81 -1.48,-2.04" transform="translate(93.3 192.2) rotate(16)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.63 1.42,-1.96 5.35,-1.74 2.30,0.75 3.31,4.56 0.00,2.42 -3.31,4.56 -2.30,0.75 -5.35,-1.74 -1.42,-1.96" transform="translate(114.9 196.7) rotate(-5)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.62 1.67,-2.30 6.30,-2.05 2.71,0.88 3.89,5.36 0.00,2.85 -3.89,5.36 -2.71,0.88 -6.30,-2.05 -1.67,-2.30" transform="translate(136.6 198.9) rotate(-26)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.39 1.87,-2.57 7.03,-2.28 3.02,0.98 4.34,5.98 0.00,3.18 -4.34,5.98 -3.02,0.98 -7.03,-2.28 -1.87,-2.57" transform="translate(158.4 198.5) rotate(-25)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.01 1.77,-2.44 6.66,-2.17 2.87,0.93 4.12,5.67 0.00,3.01 -4.12,5.67 -2.87,0.93 -6.66,-2.17 -1.77,-2.44" transform="translate(180.4 195.8) rotate(19)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.53 1.90,-2.62 7.17,-2.33 3.08,1.00 4.43,6.10 0.00,3.24 -4.43,6.10 -3.08,1.00 -7.17,-2.33 -1.90,-2.62" transform="translate(202.5 190.7) rotate(-29)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.16 1.81,-2.49 6.81,-2.21 2.93,0.95 4.21,5.79 0.00,3.08 -4.21,5.79 -2.93,0.95 -6.81,-2.21 -1.81,-2.49" transform="translate(224.7 183.1) rotate(9)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.08 1.28,-1.77 4.83,-1.57 2.08,0.67 2.99,4.11 0.00,2.18 -2.99,4.11 -2.08,0.67 -4.83,-1.57 -1.28,-1.77" transform="translate(247.0 173.2) rotate(26)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.85 1.48,-2.04 5.57,-1.81 2.39,0.78 3.44,4.74 0.00,2.52 -3.44,4.74 -2.39,0.78 -5.57,-1.81 -1.48,-2.04" transform="translate(269.4 160.8) rotate(8)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.00 1.77,-2.44 6.66,-2.16 2.86,0.93 4.12,5.67 0.00,3.01 -4.12,5.67 -2.86,0.93 -6.66,-2.16 -1.77,-2.44" transform="translate(292.0 146.0) rotate(-6)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <path d="M8 289 Q148 476 292 281" fill="none" stroke="#b08a48" stroke-width=".85"/>
  <polygon points="0.00,-8.35 2.11,-2.91 7.94,-2.58 3.42,1.11 4.91,6.76 0.00,3.59 -4.91,6.76 -3.42,1.11 -7.94,-2.58 -2.11,-2.91" transform="translate(8.0 289.0) rotate(32)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.28 1.59,-2.18 5.97,-1.94 2.57,0.83 3.69,5.08 0.00,2.70 -3.69,5.08 -2.57,0.83 -5.97,-1.94 -1.59,-2.18" transform="translate(25.5 310.9) rotate(15)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.53 2.16,-2.97 8.11,-2.64 3.49,1.13 5.01,6.90 0.00,3.67 -5.01,6.90 -3.49,1.13 -8.11,-2.64 -2.16,-2.97" transform="translate(43.1 329.8) rotate(-31)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.61 2.18,-3.00 8.19,-2.66 3.52,1.14 5.06,6.97 0.00,3.70 -5.06,6.97 -3.52,1.14 -8.19,-2.66 -2.18,-3.00" transform="translate(60.6 345.7) rotate(32)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.07 1.53,-2.11 5.78,-1.88 2.48,0.81 3.57,4.91 0.00,2.61 -3.57,4.91 -2.48,0.81 -5.78,-1.88 -1.53,-2.11" transform="translate(78.2 358.6) rotate(23)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.36 2.11,-2.91 7.95,-2.58 3.42,1.11 4.92,6.77 0.00,3.60 -4.92,6.77 -3.42,1.11 -7.95,-2.58 -2.11,-2.91" transform="translate(95.9 368.6) rotate(-2)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.75 1.96,-2.70 7.37,-2.39 3.17,1.03 4.55,6.27 0.00,3.33 -4.55,6.27 -3.17,1.03 -7.37,-2.39 -1.96,-2.70" transform="translate(113.6 375.5) rotate(-29)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.40 1.62,-2.23 6.08,-1.98 2.62,0.85 3.76,5.17 0.00,2.75 -3.76,5.17 -2.62,0.85 -6.08,-1.98 -1.62,-2.23" transform="translate(131.3 379.5) rotate(-34)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.42 1.88,-2.58 7.06,-2.29 3.04,0.99 4.36,6.01 0.00,3.19 -4.36,6.01 -3.04,0.99 -7.06,-2.29 -1.88,-2.58" transform="translate(149.0 380.5) rotate(-16)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.03 1.78,-2.45 6.69,-2.17 2.88,0.93 4.13,5.69 0.00,3.02 -4.13,5.69 -2.88,0.93 -6.69,-2.17 -1.78,-2.45" transform="translate(166.8 378.5) rotate(18)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.00 1.52,-2.09 5.71,-1.85 2.45,0.80 3.53,4.85 0.00,2.58 -3.53,4.85 -2.45,0.80 -5.71,-1.85 -1.52,-2.09" transform="translate(184.6 373.5) rotate(21)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.97 2.27,-3.12 8.53,-2.77 3.67,1.19 5.27,7.26 0.00,3.86 -5.27,7.26 -3.67,1.19 -8.53,-2.77 -2.27,-3.12" transform="translate(202.4 365.6) rotate(24)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.06 1.78,-2.46 6.71,-2.18 2.89,0.94 4.15,5.71 0.00,3.03 -4.15,5.71 -2.89,0.94 -6.71,-2.18 -1.78,-2.46" transform="translate(220.2 354.6) rotate(11)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.34 1.60,-2.20 6.03,-1.96 2.59,0.84 3.73,5.13 0.00,2.73 -3.73,5.13 -2.59,0.84 -6.03,-1.96 -1.60,-2.20" transform="translate(238.1 340.7) rotate(-2)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.41 1.62,-2.23 6.10,-1.98 2.62,0.85 3.77,5.19 0.00,2.76 -3.77,5.19 -2.62,0.85 -6.10,-1.98 -1.62,-2.23" transform="translate(256.1 323.8) rotate(10)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.99 2.27,-3.13 8.55,-2.78 3.68,1.20 5.29,7.28 0.00,3.87 -5.29,7.28 -3.68,1.20 -8.55,-2.78 -2.27,-3.13" transform="translate(274.0 303.9) rotate(-28)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.66 1.94,-2.67 7.29,-2.37 3.13,1.02 4.50,6.20 0.00,3.30 -4.50,6.20 -3.13,1.02 -7.29,-2.37 -1.94,-2.67" transform="translate(292.0 281.0) rotate(-14)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <!-- Name: Amina -->
  <path d="M51.0 169 Q150 193 249.0 169" fill="none" stroke="#8c6854" stroke-width="1"/>
  <g transform="translate(80.40 175.97) rotate(-7)" filter="url(#paperShadow)">
    <path d="M-17.60 0 L17.60 -1 L16.60 46.46 L-16.60 45.46 Z" fill="#e59b9e"/>
    <path d="M-15.60 1 H15.60" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="35.31" text-anchor="middle" font-family="Arial,sans-serif" font-size="38.56" font-style="normal" font-weight="bold" fill="#444269">A</text>
  </g>
  <g transform="translate(115.20 182.94) rotate(-4)" filter="url(#paperShadow)">
    <path d="M-17.60 0 L17.60 -1 L16.60 45.53 L-16.60 44.53 Z" fill="#393653"/>
    <path d="M-15.60 1 H15.60" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="34.61" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="37.79" font-style="normal" font-weight="normal" fill="#f5e193">m</text>
  </g>
  <g transform="translate(150.00 184.76) rotate(-4)" filter="url(#paperShadow)">
    <path d="M-16.54 0 L16.54 -1 L15.54 47.10 L-15.54 46.10 Z" fill="#e7a5a4"/>
    <path d="M-14.54 1 H14.54" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="35.79" text-anchor="middle" font-family="Georgia,serif" font-size="39.09" font-style="normal" font-weight="bold" fill="#653c63">i</text>
  </g>
  <g transform="translate(184.80 180.87) rotate(-4)" filter="url(#paperShadow)">
    <path d="M-16.96 0 L16.96 -1 L15.96 44.49 L-15.96 43.49 Z" fill="#83a274"/>
    <path d="M-14.96 1 H14.96" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="33.82" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-size="36.93" font-style="normal" font-weight="bold" fill="#a54640">n</text>
  </g>
  <g transform="translate(219.60 178.69) rotate(-10)" filter="url(#paperShadow)">
    <path d="M-17.90 0 L17.90 -1 L16.90 43.84 L-16.90 42.84 Z" fill="#d77c45"/>
    <path d="M-15.90 1 H15.90" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="33.32" text-anchor="middle" font-family="Georgia,serif" font-size="36.39" font-style="italic" font-weight="bold" fill="#f5d276">a</text>
  </g>
  <!-- Happy -->
  <path d="M30.5 227 Q150 251 269.5 227" fill="none" stroke="#8c6854" stroke-width="1"/>
  <g transform="translate(64.00 234.08) rotate(6)" filter="url(#paperShadow)">
    <path d="M-21.18 0 L21.18 -1 L20.18 59.57 L-20.18 58.57 Z" fill="#f4d369"/>
    <path d="M-19.18 1 H19.18" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="45.27" text-anchor="middle" font-family="Georgia,serif" font-size="47.44" font-style="italic" font-weight="bold" fill="#8a313a">H</text>
  </g>
  <g transform="translate(107.00 239.58) rotate(6)" filter="url(#paperShadow)">
    <path d="M-19.93 0 L19.93 -1 L18.93 57.65 L-18.93 56.65 Z" fill="#e59b9e"/>
    <path d="M-17.93 1 H17.93" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="43.81" text-anchor="middle" font-family="Arial,sans-serif" font-size="44.64" font-style="normal" font-weight="normal" fill="#444269">a</text>
  </g>
  <g transform="translate(150.00 241.69) rotate(6)" filter="url(#paperShadow)">
    <path d="M-21.99 0 L21.99 -1 L20.99 49.08 L-20.99 48.08 Z" fill="#393653"/>
    <path d="M-19.99 1 H19.99" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="37.30" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="40.74" font-style="normal" font-weight="bold" fill="#f5e193">P</text>
  </g>
  <g transform="translate(193.00 241.98) rotate(9)" filter="url(#paperShadow)">
    <path d="M-20.97 0 L20.97 -1 L19.97 48.76 L-19.97 47.76 Z" fill="#e7a5a4"/>
    <path d="M-18.97 1 H18.97" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="37.06" text-anchor="middle" font-family="Georgia,serif" font-size="40.47" font-style="normal" font-weight="bold" fill="#653c63">p</text>
  </g>
  <g transform="translate(236.00 234.51) rotate(-4)" filter="url(#paperShadow)">
    <path d="M-21.69 0 L21.69 -1 L20.69 55.68 L-20.69 54.68 Z" fill="#83a274"/>
    <path d="M-19.69 1 H19.69" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="42.31" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-size="46.21" font-style="normal" font-weight="bold" fill="#a54640">Y</text>
  </g>
  <!-- Birthday! -->
  <path d="M-1.5 293 Q150 317 301.5 293" fill="none" stroke="#8c6854" stroke-width="1"/>
  <g transform="translate(26.00 301.42) rotate(-7)" filter="url(#paperShadow)">
    <path d="M-16.10 0 L16.10 -1 L15.10 54.02 L-15.10 53.02 Z" fill="#d77c45"/>
    <path d="M-14.10 1 H14.10" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="41.06" text-anchor="middle" font-family="Georgia,serif" font-size="36.07" font-style="italic" font-weight="bold" fill="#f5d276">B</text>
  </g>
  <g transform="translate(57.00 302.29) rotate(-10)" filter="url(#paperShadow)">
    <path d="M-14.90 0 L14.90 -1 L13.90 56.64 L-13.90 55.64 Z" fill="#444b6d"/>
    <path d="M-12.90 1 H12.90" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="43.04" text-anchor="middle" font-family="Arial,sans-serif" font-size="44.70" font-style="normal" font-weight="normal" fill="#86af71">i</text>
  </g>
  <g transform="translate(88.00 305.87) rotate(-10)" filter="url(#paperShadow)">
    <path d="M-14.81 0 L14.81 -1 L13.81 47.56 L-13.81 46.56 Z" fill="#e9a1a0"/>
    <path d="M-12.81 1 H12.81" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="36.15" text-anchor="middle" font-family="Georgia,serif" font-size="33.17" font-style="normal" font-weight="bold" fill="#514166">R</text>
  </g>
  <g transform="translate(119.00 308.93) rotate(3)" filter="url(#paperShadow)">
    <path d="M-14.45 0 L14.45 -1 L13.45 52.42 L-13.45 51.42 Z" fill="#4b416e"/>
    <path d="M-12.45 1 H12.45" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="39.84" text-anchor="middle" font-family="Arial,sans-serif" font-size="32.37" font-style="normal" font-weight="bold" fill="#ffdb62">t</text>
  </g>
  <g transform="translate(150.00 308.14) rotate(-10)" filter="url(#paperShadow)">
    <path d="M-15.49 0 L15.49 -1 L14.49 47.82 L-14.49 46.82 Z" fill="#f4cba9"/>
    <path d="M-13.49 1 H13.49" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="36.34" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="34.69" font-style="normal" font-weight="bold" fill="#8d313c">H</text>
  </g>
  <g transform="translate(181.00 306.72) rotate(-7)" filter="url(#paperShadow)">
    <path d="M-15.81 0 L15.81 -1 L14.81 50.74 L-14.81 49.74 Z" fill="#70a075"/>
    <path d="M-13.81 1 H13.81" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="38.57" text-anchor="middle" font-family="Georgia,serif" font-size="35.41" font-style="italic" font-weight="normal" fill="#e38a4a">d</text>
  </g>
  <g transform="translate(212.00 306.90) rotate(-7)" filter="url(#paperShadow)">
    <path d="M-15.21 0 L15.21 -1 L14.21 54.70 L-14.21 53.70 Z" fill="#a33c46"/>
    <path d="M-13.21 1 H13.21" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="41.57" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-size="34.06" font-style="normal" font-weight="bold" fill="#39486b">A</text>
  </g>
  <g transform="translate(243.00 305.16) rotate(-4)" filter="url(#paperShadow)">
    <path d="M-16.11 0 L16.11 -1 L15.11 53.44 L-15.11 52.44 Z" fill="#f4d369"/>
    <path d="M-14.11 1 H14.11" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="40.62" text-anchor="middle" font-family="Georgia,serif" font-size="36.09" font-style="normal" font-weight="bold" fill="#8a313a">y</text>
  </g>
  <g transform="translate(274.00 300.90) rotate(-10)" filter="url(#paperShadow)">
    <path d="M-15.13 0 L15.13 -1 L14.13 52.64 L-14.13 51.64 Z" fill="#e59b9e"/>
    <path d="M-13.13 1 H13.13" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="40.00" text-anchor="middle" font-family="Arial,sans-serif" font-size="43.69" font-style="normal" font-weight="bold" fill="#444269">!</text>
  </g>
  <!-- Year: 2026 -->
  <path d="M81.5 361 Q150 385 218.5 361" fill="none" stroke="#8c6854" stroke-width="1"/>
  <g transform="translate(107.62 368.88) rotate(-7)" filter="url(#paperShadow)">
    <path d="M-13.73 0 L13.73 -1 L12.73 32.59 L-12.73 31.59 Z" fill="#e7a5a4"/>
    <path d="M-11.73 1 H11.73" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="24.77" text-anchor="middle" font-family="Georgia,serif" font-size="27.05" font-style="normal" font-weight="bold" fill="#653c63">2</text>
  </g>
  <g transform="translate(135.88 374.19) rotate(3)" filter="url(#paperShadow)">
    <path d="M-14.50 0 L14.50 -1 L13.50 33.07 L-13.50 32.07 Z" fill="#83a274"/>
    <path d="M-12.50 1 H12.50" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="25.13" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-size="27.45" font-style="normal" font-weight="normal" fill="#a54640">0</text>
  </g>
  <g transform="translate(164.12 374.12) rotate(6)" filter="url(#paperShadow)">
    <path d="M-14.24 0 L14.24 -1 L13.24 37.15 L-13.24 36.15 Z" fill="#d77c45"/>
    <path d="M-12.24 1 H12.24" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="28.23" text-anchor="middle" font-family="Georgia,serif" font-size="30.83" font-style="italic" font-weight="bold" fill="#f5d276">2</text>
  </g>
  <g transform="translate(192.38 370.46) rotate(3)" filter="url(#paperShadow)">
    <path d="M-14.55 0 L14.55 -1 L13.55 34.51 L-13.55 33.51 Z" fill="#444b6d"/>
    <path d="M-12.55 1 H12.55" stroke="#fff8de" stroke-width=".8" opacity=".5"/>
    <circle cx="0" cy="2" r="1" fill="#9d755c"/>
    <text x="0" y="26.23" text-anchor="middle" font-family="Arial,sans-serif" font-size="28.64" font-style="normal" font-weight="bold" fill="#86af71">6</text>
  </g>
  <path d="M4 208 Q3 291 13 362" fill="none" stroke="#b08a48" stroke-width=".85"/>
  <polygon points="0.00,-6.11 1.54,-2.13 5.81,-1.89 2.50,0.81 3.59,4.94 0.00,2.63 -3.59,4.94 -2.50,0.81 -5.81,-1.89 -1.54,-2.13" transform="translate(4.0 208.0) rotate(-29)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-4.52 1.14,-1.57 4.30,-1.40 1.85,0.60 2.66,3.66 0.00,1.94 -2.66,3.66 -1.85,0.60 -4.30,-1.40 -1.14,-1.57" transform="translate(4.0 235.3) rotate(34)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-4.47 1.13,-1.56 4.25,-1.38 1.83,0.59 2.63,3.62 0.00,1.92 -2.63,3.62 -1.83,0.59 -4.25,-1.38 -1.13,-1.56" transform="translate(4.6 262.0) rotate(34)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.45 1.63,-2.24 6.14,-1.99 2.64,0.86 3.79,5.22 0.00,2.77 -3.79,5.22 -2.64,0.86 -6.14,-1.99 -1.63,-2.24" transform="translate(5.8 288.0) rotate(21)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-4.89 1.23,-1.70 4.65,-1.51 2.00,0.65 2.87,3.95 0.00,2.10 -2.87,3.95 -2.00,0.65 -4.65,-1.51 -1.23,-1.70" transform="translate(7.6 313.3) rotate(29)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-4.49 1.13,-1.56 4.27,-1.39 1.84,0.60 2.64,3.63 0.00,1.93 -2.64,3.63 -1.84,0.60 -4.27,-1.39 -1.13,-1.56" transform="translate(10.0 338.0) rotate(-11)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-4.37 1.10,-1.52 4.16,-1.35 1.79,0.58 2.57,3.53 0.00,1.88 -2.57,3.53 -1.79,0.58 -4.16,-1.35 -1.10,-1.52" transform="translate(13.0 362.0) rotate(9)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <path d="M295 198 Q298 291 286 362" fill="none" stroke="#b08a48" stroke-width=".85"/>
  <polygon points="0.00,-4.57 1.15,-1.59 4.35,-1.41 1.87,0.61 2.69,3.70 0.00,1.96 -2.69,3.70 -1.87,0.61 -4.35,-1.41 -1.15,-1.59" transform="translate(295.0 198.0) rotate(-10)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.80 1.47,-2.02 5.51,-1.79 2.37,0.77 3.41,4.69 0.00,2.49 -3.41,4.69 -2.37,0.77 -5.51,-1.79 -1.47,-2.02" transform="translate(295.6 228.4) rotate(13)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.15 1.30,-1.79 4.90,-1.59 2.11,0.68 3.03,4.17 0.00,2.21 -3.03,4.17 -2.11,0.68 -4.90,-1.59 -1.30,-1.79" transform="translate(295.3 257.6) rotate(-27)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-4.58 1.16,-1.59 4.36,-1.42 1.87,0.61 2.69,3.70 0.00,1.97 -2.69,3.70 -1.87,0.61 -4.36,-1.42 -1.16,-1.59" transform="translate(294.2 285.5) rotate(-26)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.43 1.37,-1.89 5.17,-1.68 2.22,0.72 3.19,4.40 0.00,2.34 -3.19,4.40 -2.22,0.72 -5.17,-1.68 -1.37,-1.89" transform="translate(292.3 312.2) rotate(-29)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-5.72 1.45,-1.99 5.44,-1.77 2.34,0.76 3.36,4.63 0.00,2.46 -3.36,4.63 -2.34,0.76 -5.44,-1.77 -1.45,-1.99" transform="translate(289.6 337.7) rotate(-19)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <polygon points="0.00,-4.08 1.03,-1.42 3.88,-1.26 1.67,0.54 2.40,3.30 0.00,1.75 -2.40,3.30 -1.67,0.54 -3.88,-1.26 -1.03,-1.42" transform="translate(286.0 362.0) rotate(27)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".25" filter="url(#paperShadow)"/>
  <path d="M20 394 Q150 495 280 394" fill="none" stroke="#b08a48" stroke-width=".9"/>
  <polygon points="0.00,-6.54 1.69,-2.33 6.22,-2.02 2.74,0.89 3.85,5.29 0.00,2.88 -3.85,5.29 -2.74,0.89 -6.22,-2.02 -1.69,-2.33" transform="translate(20.0 394.0) rotate(14)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.35 1.90,-2.62 6.99,-2.27 3.07,1.00 4.32,5.94 0.00,3.23 -4.32,5.94 -3.07,1.00 -6.99,-2.27 -1.90,-2.62" transform="translate(38.6 407.4) rotate(-13)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.59 1.71,-2.35 6.27,-2.04 2.76,0.90 3.88,5.33 0.00,2.90 -3.88,5.33 -2.76,0.90 -6.27,-2.04 -1.71,-2.35" transform="translate(57.1 418.7) rotate(3)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.88 2.04,-2.81 7.50,-2.44 3.30,1.07 4.63,6.38 0.00,3.47 -4.63,6.38 -3.30,1.07 -7.50,-2.44 -2.04,-2.81" transform="translate(75.7 428.0) rotate(-17)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.44 1.92,-2.65 7.08,-2.30 3.11,1.01 4.37,6.02 0.00,3.27 -4.37,6.02 -3.11,1.01 -7.08,-2.30 -1.92,-2.65" transform="translate(94.3 435.2) rotate(1)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.66 2.24,-3.08 8.24,-2.68 3.62,1.18 5.09,7.01 0.00,3.81 -5.09,7.01 -3.62,1.18 -8.24,-2.68 -2.24,-3.08" transform="translate(112.9 440.4) rotate(-16)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.76 1.75,-2.41 6.43,-2.09 2.83,0.92 3.97,5.47 0.00,2.98 -3.97,5.47 -2.83,0.92 -6.43,-2.09 -1.75,-2.41" transform="translate(131.4 443.5) rotate(16)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.35 1.64,-2.26 6.04,-1.96 2.66,0.86 3.73,5.14 0.00,2.80 -3.73,5.14 -2.66,0.86 -6.04,-1.96 -1.64,-2.26" transform="translate(150.0 444.5) rotate(5)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.02 2.08,-2.86 7.63,-2.48 3.36,1.09 4.72,6.49 0.00,3.53 -4.72,6.49 -3.36,1.09 -7.63,-2.48 -2.08,-2.86" transform="translate(168.6 443.5) rotate(22)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.52 1.69,-2.32 6.20,-2.02 2.73,0.89 3.83,5.28 0.00,2.87 -3.83,5.28 -2.73,0.89 -6.20,-2.02 -1.69,-2.32" transform="translate(187.1 440.4) rotate(23)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.70 1.73,-2.39 6.38,-2.07 2.81,0.91 3.94,5.42 0.00,2.95 -3.94,5.42 -2.81,0.91 -6.38,-2.07 -1.73,-2.39" transform="translate(205.7 435.2) rotate(-13)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-6.60 1.71,-2.35 6.28,-2.04 2.76,0.90 3.88,5.34 0.00,2.90 -3.88,5.34 -2.76,0.90 -6.28,-2.04 -1.71,-2.35" transform="translate(224.3 428.0) rotate(-5)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-7.73 2.00,-2.75 7.35,-2.39 3.23,1.05 4.54,6.25 0.00,3.40 -4.54,6.25 -3.23,1.05 -7.35,-2.39 -2.00,-2.75" transform="translate(242.9 418.7) rotate(-16)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.43 2.18,-3.00 8.02,-2.61 3.53,1.15 4.96,6.82 0.00,3.71 -4.96,6.82 -3.53,1.15 -8.02,-2.61 -2.18,-3.00" transform="translate(261.4 407.4) rotate(27)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
  <polygon points="0.00,-8.27 2.14,-2.94 7.86,-2.56 3.46,1.12 4.86,6.69 0.00,3.64 -4.86,6.69 -3.46,1.12 -7.86,-2.56 -2.14,-2.94" transform="translate(280.0 394.0) rotate(3)" fill="url(#goldStar)" stroke="#a77b32" stroke-width=".3" filter="url(#paperShadow)"/>
</svg>
`;

document.getElementById('partyDecorAnchor').outerHTML = partyDecor.trim();
