import { focusLines, frame, rain, seeded, skyline, speedLines, splatter } from './draw';
import { hakushiCloak, sumiBack } from './people';

export const cityNight = frame(
  640,
  420,
  `<rect width="640" height="420" fill="var(--ink)"/><circle cx="470" cy="120" r="74" fill="var(--paper)"/><circle cx="470" cy="120" r="74" fill="url(#t1)"/>
  <path d="M0 150C120 130 180 170 300 150S520 170 640 140V176C520 200 420 180 300 186S120 170 0 190Z" fill="var(--ink)"/>
  ${skyline(640, 420, 90, 230, 7, 'var(--paper)', 'var(--ink)', 0.3)}
  ${skyline(640, 440, 40, 150, 12, 'var(--ink)', 'var(--paper)', 0.4)}`,
);
export const cityDay = frame(
  640,
  420,
  `<rect width="640" height="420" fill="var(--paper)"/><path d="M0 0H640V200H0Z" fill="url(#t1)"/>
  <path d="M60 110c20-34 70-34 86-8 30-14 60 4 58 28H40c-6-10 4-20 20-20ZM420 80c16-26 54-26 66-6 26-10 48 4 46 22H404c-4-8 4-16 16-16Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
  ${skyline(640, 420, 120, 270, 33, 'var(--paper)', 'var(--ink)', 0.42).replace('fill="var(--paper)"/>', 'fill="var(--paper)" stroke="var(--ink)" stroke-width="2.200"/>')}
  ${skyline(640, 430, 30, 110, 40, 'var(--ink)', 'var(--paper)', 0.35)}`,
);

// The city after Hakushi: only outlines are left
export const cityBlank = frame(
  640,
  420,
  `<rect width="640" height="420" fill="var(--paper)"/>
  ${skyline(640, 420, 90, 250, 7, 'none', 'none', 0).replace('fill="none"/>', 'fill="var(--paper)" stroke="var(--ink)" stroke-width="1.300" stroke-dasharray="7 6"/>')}
  <g transform="translate(330 420) scale(.62)">${hakushiCloak()}</g>`,
);

// An alley in one-point perspective
export const alley = frame(
  420,
  640,
  `<rect width="420" height="640" fill="var(--paper)"/>
  <path d="M0 0H150L190 280V330L0 640Z" fill="var(--ink)"/><path d="M420 0H270L230 280V330L420 640Z" fill="var(--ink)"/>
  <path d="M190 330H230L420 640H0Z" fill="url(#t2)"/><path d="M190 330H230L420 640H0Z" fill="none" stroke="var(--ink)" stroke-width="3"/>
  <path d="M206 350l-50 290M214 350l50 290" stroke="var(--ink)" stroke-width="2"/>
  <g fill="var(--paper)"><path d="M24 90L84 118V300L24 296ZM104 128L140 146V292L104 290ZM396 60L330 92V330L396 340ZM312 104L280 122V270L312 274Z"/></g>
  <g fill="var(--spot)"><path d="M30 100L78 122V160L30 146ZM390 72L336 98V140L390 124Z"/></g>
  <g stroke="var(--ink)" stroke-width="4" fill="none"><path d="M40 172h30M55 168v40M42 200l26 26M44 246h24M56 232v44M346 166h34M362 156v50M348 214l28 30M350 262h28M364 250v50M112 170h20M122 164v36M112 214h20M290 146h16M298 142v34M288 190h20"/></g>
  <path d="M150 0C170 60 180 90 210 90S250 60 270 0M150 40C180 120 240 120 270 40" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <path d="M204 250h12v80h-12Z" fill="var(--ink)"/>${rain(420, 640, 60, 14, 'var(--ink)')}`,
);

// The gate at the top of the stairs
export const gate = frame(
  520,
  520,
  `<rect width="520" height="520" fill="var(--paper)"/><circle cx="260" cy="190" r="130" fill="var(--spot)"/>
  <path d="M0 400C90 340 160 360 260 350S430 340 520 396V520H0Z" fill="var(--ink)"/>
  <g fill="var(--ink)"><path d="M96 90C200 112 320 112 424 90L430 124C320 142 200 142 90 124ZM128 168H392V190H128ZM150 130H182L176 420H140ZM338 130H370L380 420H344ZM246 138H274V170H246Z"/></g>
  <path d="M196 520L228 360H292L324 520Z" fill="var(--paper)"/><path d="M225 376h70M221 396h78M217 418h86M212 442h96M206 468h108M200 496h120" stroke="var(--ink)" stroke-width="4"/>
  <path d="M0 300C30 240 50 220 60 160 80 230 100 260 90 340 60 420 20 420 0 410ZM520 300c-30-60-50-80-60-140-20 70-40 100-30 180 30 80 70 80 90 70Z" fill="var(--ink)"/>
  <g stroke="var(--paper)" stroke-width="1.500" fill="none"><path d="M158 150l-6 250M362 150l8 250M110 108c100 16 200 16 300 0"/></g>`,
);

// The nib: the most important tool in the city
export const nib = frame(
  420,
  420,
  `<rect width="420" height="420" fill="var(--paper)"/><path d="M0 0H420V420H0Z" fill="url(#t1)"/>
  <g transform="translate(210 40) rotate(18)"><path d="M-46-80H46V70H-46Z" fill="var(--ink)"/><path d="M-30-80V70M22-80V70" stroke="var(--paper)" stroke-width="3"/>
  <path d="M-40 60H40L58 128C56 206 22 262 0 320-22 262-56 206-58 128Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/>
  <path d="M10 60H40L58 128C56 206 22 262 0 320 26 240 40 160 10 60Z" fill="url(#t3)"/>
  <circle cx="0" cy="168" r="11" fill="var(--ink)"/><path d="M0 176V320" stroke="var(--ink)" stroke-width="3.500"/><path d="M-36 132C-16 122 16 122 36 132M-32 148C-14 140 14 140 32 148" fill="none" stroke="var(--ink)" stroke-width="2.200"/></g>
  <path d="M112 330C108 352 98 366 98 380a14 14 0 0 0 28 0C126 366 116 352 112 330Z" fill="var(--ink)"/>
  <path d="M40 420C70 396 160 396 190 420Z" fill="var(--ink)"/>${splatter(112, 400, 90, 16, 6, 'var(--ink)', Math.PI, Math.PI * 2)}`,
);

export const train = frame(
  640,
  300,
  `<rect width="640" height="300" fill="var(--ink)"/>${speedLines(640, 110, 30, 8, 'var(--paper)')}
  <path d="M-10 210V96C-10 84 10 80 30 80H470C560 84 616 128 646 210Z" fill="var(--paper)"/>
  <path d="M-10 176H620L646 210H-10Z" fill="var(--spot)"/><path d="M470 80C560 84 616 128 646 210H560C560 150 530 100 470 80Z" fill="url(#t2)"/>
  <g fill="var(--ink)"><path d="M10 104H70V150H10ZM90 104H150V150H90ZM170 104H230V150H170ZM250 104H310V150H250ZM330 104H390V150H330ZM410 104H466C476 116 482 132 484 150H410ZM506 106C540 116 566 134 582 156H520C518 136 514 120 506 106Z"/></g>
  <path d="M0 226H640M0 250H640" stroke="var(--paper)" stroke-width="4"/>${speedLines(640, 300, 46, 19, 'var(--ink)')}${speedLines(640, 90, 26, 23, 'var(--paper)').replace('<path', '<path transform="translate(0 212)"')}`,
);

export const storm = frame(
  640,
  420,
  `<rect width="640" height="420" fill="var(--ink)"/>
  <g filter="url(#rough)" fill="none" stroke="var(--paper)" stroke-linecap="round"><path d="M-20 120C80 40 160 160 260 90S430 20 520 90 640 90 680 60" stroke-width="26"/><path d="M-20 170C100 110 190 210 300 150S480 100 560 150 640 160 680 130" stroke-width="12"/><path d="M-20 60C120 10 220 90 330 30S520-10 680 20" stroke-width="16"/><path d="M-20 210C120 170 210 240 330 200S540 180 680 200" stroke-width="5"/></g>
  <path d="M400 130L340 236H384L330 350 452 214H404L446 130Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="4"/>
  ${rain(640, 420, 110, 2, 'var(--paper)')}${skyline(640, 420, 14, 70, 52, 'var(--ink)', 'var(--paper)', 0.2)}`,
);

export const impact = frame(
  500,
  500,
  `<rect width="500" height="500" fill="var(--paper)"/>${focusLines(250, 250, 120, 520, 110, 77, 1)}
  <path d="M250 110L276 186 346 142 320 216 402 214 334 258 396 318 312 304 316 390 256 326 206 396 200 312 112 336 172 266 96 216 184 214 158 138 226 184Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
  <path d="M250 176L266 222 308 200 290 240 336 250 292 266 312 306 264 288 246 330 230 288 184 302 210 264 166 244 214 236 200 200 238 220Z" fill="var(--spot)"/>`,
);

export const crows = frame(
  640,
  300,
  `<rect width="640" height="300" fill="var(--paper)"/><circle cx="120" cy="120" r="70" fill="var(--spot)"/><path d="M0 0H640V300H0Z" fill="url(#t1)"/>
  <path d="M-10 90C200 130 420 130 650 70M-10 130C200 174 420 170 650 116M500 0V300M480 40h60M486 60h50" fill="none" stroke="var(--ink)" stroke-width="3.500"/>
  ${[
    [250, 121, 1],
    [310, 122, 0.9],
    [410, 113, 1.1],
  ]
    .map(
      ([x, y, s]) =>
        `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 6L-8-14C-6-34 8-42 20-36L36-32 24-26C26-8 16 4 2 4L-4 12-8 4Z" fill="var(--ink)"/><circle cx="17" cy="-30" r="1.800" fill="var(--paper)"/></g>`,
    )
    .join('')}
  <path d="M560 200c-20-30-44-34-70-26 20 2 34 10 42 26-14 4-20 10-24 22 16-10 30-10 44-2 22 4 40-6 58-32-22 8-36 8-50 12Z" fill="var(--ink)"/>`,
);

// Rows of plain paper windows: citizens waiting to be drawn again
export const crowd = (seed: number) => {
  const rnd = seeded(seed);
  let out = '';
  for (let i = 0; i < 9; i++) {
    const x = 20 + i * 45 + rnd() * 14;
    const h = 96 + rnd() * 46;
    const dark = rnd() < 0.55;
    out += `<g transform="translate(${x.toFixed(0)} ${(300 - h).toFixed(0)})"><path d="M-30 200C-32 90-22 52 0 48S32 90 30 200Z" fill="${dark ? 'var(--ink)' : 'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/><path d="M-17 24C-17 4-8-6 0-6S17 4 17 24 8 52 0 52-17 44-17 24Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><path d="M-19 22C-22-8-8-16 2-16S24-4 19 22L10 8-4 12-12 6Z" fill="var(--ink)"/></g>`;
  }
  return frame(
    420,
    300,
    `<rect width="420" height="300" fill="var(--paper)"/><path d="M0 0H420V180H0Z" fill="url(#t2)"/>${out}`,
  );
};

export const duel = frame(
  640,
  420,
  `<rect width="640" height="420" fill="var(--paper)"/><circle cx="320" cy="210" r="176" fill="var(--spot)"/>${focusLines(320, 210, 230, 480, 90, 41, 0.9)}
  <path d="M0 372H640V420H0Z" fill="var(--ink)"/>
  <g transform="translate(150 374) scale(.86)">${sumiBack('var(--paper)')}</g><g transform="translate(494 392) scale(.92)">${hakushiCloak()}</g>`,
);

// Only the roofs, so the background of the element shows as the sky
export const skylineBand = frame(
  600,
  430,
  `<circle cx="150" cy="120" r="56" fill="var(--paper)"/>${skyline(600, 430, 70, 220, 61, 'var(--ink)', 'var(--spot)', 0.45)}`,
);
