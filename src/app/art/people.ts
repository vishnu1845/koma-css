import { focusLines, frame, rain, skyline, speedLines, splatter } from './draw';

// ONE EYE, drawn around 0,0. The other one is the same eye mirrored.
const eye = (
  x: number,
  y: number,
  s: number,
  flip: boolean,
  id: string,
  narrow = 1,
  tilt = -5,
): string => `
<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s * narrow}) rotate(${tilt})">
  <clipPath id="${id}"><path d="M-70 8C-52-22-14-36 26-30 52-26 68-12 76 4 62 22 36 33 4 34-28 34-54 24-70 8Z"/></clipPath>
  <path d="M-70 8C-52-22-14-36 26-30 52-26 68-12 76 4 62 22 36 33 4 34-28 34-54 24-70 8Z" fill="var(--paper)"/>
  <g clip-path="url(#${id})">
    <ellipse cx="6" cy="0" rx="29" ry="36" fill="var(--ink)"/>
    <path d="M-18 8a25 27 0 0 0 48 0a30 22 0 0 0-48 0Z" fill="var(--spot)"/>
    <ellipse cx="6" cy="2" rx="11" ry="15" fill="var(--ink)"/>
    <path d="M-80-40H90V-14C60-24 20-26-10-22-40-18-62-6-80 8Z" fill="var(--ink)" opacity=".38"/>
    <ellipse cx="-7" cy="-13" rx="8" ry="10" fill="var(--paper)"/>
    <circle cx="19" cy="15" r="3.600" fill="var(--paper)"/>
  </g>
  <path d="M-82 14C-62-22-20-46 28-40 58-36 78-18 92-2L112-10C102 2 94 8 84 10 70-10 50-23 24-26-16-31-52-14-82 14Z" fill="var(--ink)"/>
  <path d="M70-20L98-30 82-10ZM52-32L74-48 66-26Z" fill="var(--ink)"/>
  <path d="M-40 34C-16 43 26 43 58 26" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
  <path d="M-58-24C-32-48 14-60 60-48" fill="none" stroke="var(--ink)" stroke-width="2.600" stroke-linecap="round"/>
</g>`;
const brow = (x: number, y: number, s: number, flip: boolean, tilt = 12): string =>
  `<path transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${-tilt})" d="M-84 14C-50-6 10-20 92-16 44-8-20 2-78 27Z" fill="var(--ink)"/>`;

// SUMI: the last inker
export const sumiEyes = frame(
  600,
  210,
  `<rect width="600" height="210" fill="var(--paper)"/>
  <path d="M0 0H600V74C520 58 450 52 300 52S80 58 0 74Z" fill="url(#t2)"/>
  <path d="M286 176l12 10 10-8" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
  <path d="M0 150C40 170 80 176 120 172M600 150c-40 20-80 26-120 22" fill="none" stroke="var(--ink)" stroke-width="2"/>
  ${eye(166, 118, 1.12, true, 'e1', 0.86)}${eye(434, 118, 1.12, false, 'e2', 0.86)}
  ${brow(150, 58, 1.1, true, 13)}${brow(450, 58, 1.1, false, 13)}
  <path d="M0 0H600V20L574 96 560 24 528 66 516 14 470 58 452 8 404 40 372 6 330 84 316 10 288 118 268 8 226 48 196 6 150 62 128 12 92 74 70 20 34 104 0 30Z" fill="var(--ink)"/>
  <path d="M328 12l2 48M282 16l5 70M560 30l12 48M36 28l0 54" stroke="var(--paper)" stroke-width="1.600" fill="none" opacity=".8"/>
  <path d="M96 168l26 12M104 162l26 12M470 180l26-12M478 186l26-12" stroke="var(--ink)" stroke-width="2.200"/>`,
);

const sumiHead = (id: string, narrow = 0.86) => `
  <path d="M92 190C70 90 130 28 206 28S338 92 312 196C322 250 318 300 302 344L268 330 252 372H156L142 330 104 346C86 300 82 246 92 190Z" fill="var(--ink)"/>
  <path d="M176 330H236V400H176Z" fill="var(--paper)"/><path d="M176 346C196 372 222 368 236 344V400H176Z" fill="url(#t3)"/>
  <path d="M126 176C122 246 134 296 160 326L206 362 252 326C278 296 290 246 286 176 262 130 150 130 126 176Z" fill="var(--paper)"/>
  <path d="M126 176C150 134 262 134 286 176L286 214C260 184 152 184 126 214Z" fill="url(#t2)"/>
  <path d="M286 200C290 256 276 300 250 328L206 362 226 330C254 296 262 252 262 206Z" fill="url(#t1)"/>
  ${eye(163, 252, 0.36, true, id + 'a', narrow)}${eye(249, 252, 0.36, false, id + 'b', narrow)}
  ${brow(160, 231, 0.4, true, 14)}${brow(252, 231, 0.4, false, 14)}
  <path d="M205 276l5 14-7 2" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M190 316C200 318 212 318 222 315" fill="none" stroke="var(--ink)" stroke-width="2.800" stroke-linecap="round"/>
  <path d="M116 206C104 100 160 66 206 66S310 100 296 206L284 238 272 186 258 226 246 172 226 214 214 158 200 222 184 166 168 216 156 174 144 232 134 186 126 240Z" fill="var(--ink)"/>
  <path d="M104 200C98 260 104 310 120 356L136 318C122 280 120 240 124 204ZM308 200C314 260 308 316 288 360L276 320C290 282 292 240 288 204Z" fill="var(--ink)"/>
  <path d="M146 92C168 76 190 72 214 74M132 118C150 98 170 90 190 88M244 82C262 88 276 100 286 116M168 120l6 34M222 104l4 42M262 122l0 36" fill="none" stroke="var(--paper)" stroke-width="2.200" stroke-linecap="round"/>`;
const scarfNeck = `
  <path d="M112 380C150 350 262 350 304 380L322 430C270 462 146 462 94 430Z" fill="var(--spot)"/>
  <path d="M112 380C150 350 262 350 304 380L322 430C270 462 146 462 94 430Z" fill="none" stroke="var(--ink)" stroke-width="4"/>
  <path d="M130 384c50 26 110 28 164 2M112 408c60 34 130 34 198 0M150 372c20 12 40 16 60 16" fill="none" stroke="var(--ink)" stroke-width="2.600"/>
  <path d="M94 430C146 462 270 462 322 430 384 446 410 480 420 540H-6C4 480 32 446 94 430Z" fill="var(--ink)"/>
  <path d="M150 460l-34 80M262 460l36 80" stroke="var(--paper)" stroke-width="2"/>`;

export const sumiFace = frame(
  400,
  520,
  `<rect width="400" height="520" fill="var(--paper)"/>${focusLines(206, 250, 236, 460, 76, 9, 1)}
  <g transform="translate(-6 0)">${sumiHead('f1')}${scarfNeck}</g>`,
  'xMidYMin',
);

// The same face in the dark, half lit
export const sumiDark = frame(
  400,
  520,
  `<rect width="400" height="520" fill="var(--ink)"/>${rain(400, 520, 90, 5, 'var(--paper)')}
  <path d="M60 520C40 300 60 20 200 14S360 300 350 520Z" fill="var(--paper)" opacity=".96"/>
  <g transform="translate(-6 0)">${sumiHead('d1', 0.7)}${scarfNeck}
  <path d="M206 130C262 130 300 176 292 226 282 300 250 330 206 362Z" fill="var(--ink)" opacity=".82"/></g>`,
  'xMidYMin',
);

// SUMI FROM BEHIND, with the pen blade. Drawn as one silhouette, 0,0 at her feet.
const penBlade = (len: number) => `
  <path d="M-3 0H3V${-len}H-3Z" fill="var(--ink)"/>
  <path d="M-9 ${-len}H9L13 ${-len - 26}C12 ${-len - 58} 4 ${-len - 84} 0 ${-len - 112}C-4 ${-len - 84}-12 ${-len - 58}-13 ${-len - 26}Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>
  <path d="M0 ${-len - 112}V${-len - 48}" stroke="var(--ink)" stroke-width="2.200"/><circle cx="0" cy="${-len - 44}" r="4" fill="var(--ink)"/>`;
export const sumiBack = (scarf = 'var(--spot)') => `
  <g transform="translate(58 -96) rotate(24)">${penBlade(150)}<path d="M-3 0H3V70H-3Z" fill="var(--ink)"/></g>
  <path class="scarf" d="M-8-226C-60-236-96-212-140-222-184-232-216-206-262-218-226-196-196-198-160-196-196-184-226-164-270-166-214-144-168-168-128-172-88-176-50-184-6-198Z" fill="${scarf}" stroke="var(--ink)" stroke-width="3.500" stroke-linejoin="round"/>
  <path d="M-34-206C-44-170-54-110-70-48L-48-54-40-34-16-46 0-30 18-46 42-32 50-54 74-46C58-110 46-170 34-206Z" fill="var(--ink)"/>
  <path d="M-30-48L-34 0H-10L-6-44ZM8-44L12 0H36L30-48Z" fill="var(--ink)"/>
  <path d="M-34-206C-56-196-66-160-62-122L-46-120C-46-150-40-176-28-190ZM34-206C56-196 66-150 66-112L78-96 62-90 50-108C46-150 40-176 28-190Z" fill="var(--ink)"/>
  <path d="M-32-198C-16-214 18-214 34-198 30-188-26-188-32-198Z" fill="${scarf}" stroke="var(--ink)" stroke-width="3.500"/>
  <path d="M-26-210C-34-262-20-284 2-284S36-262 28-210L18-218 12-206 2-216-8-206-16-218Z" fill="var(--ink)"/>
  <path d="M-14-262C-8-272 2-276 12-274M-4-180C-8-140-14-100-22-62M14-180C18-140 24-104 34-66" fill="none" stroke="var(--paper)" stroke-width="2.200" stroke-linecap="round"/>`;

export const sumiRoof = frame(
  520,
  640,
  `<rect width="520" height="640" fill="var(--paper)"/><circle cx="330" cy="220" r="150" fill="var(--spot)"/><path d="M0 0H520V260H0Z" fill="url(#t1)"/>
  ${skyline(520, 560, 40, 190, 21, 'var(--ink)', 'var(--paper)', 0.28)}
  <path d="M0 520L200 486 520 540V640H0Z" fill="var(--ink)"/><path d="M0 532L200 498 520 552" fill="none" stroke="var(--paper)" stroke-width="2"/>
  <g transform="translate(296 510) scale(1.250)">${sumiBack('var(--paper)')}</g>`,
);

// SUMI STRIKING: a low lunge and one long stroke of ink
const lunge = `
  <path class="scarf" d="M-20-150C-70-176-110-150-160-172-120-140-90-134-60-128-100-120-130-128-172-112-120-96-60-110-14-124Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="3.500"/>
  <path d="M-30-140C-56-110-70-84-118-66L-170-14-190-10-186 0H-150L-88-46-46-58C-20-50 10-46 34-52L70-28 66 0H106L100-12 92-46C80-70 52-84 28-90L30-138C16-152-14-152-30-140Z" fill="var(--ink)"/>
  <path d="M20-136C54-128 86-132 116-150L122-138C90-112 54-104 20-108Z" fill="var(--ink)"/>
  <path d="M-22-146C-40-188-22-210 2-210S40-186 28-146L14-154 6-142-6-154Z" fill="var(--ink)"/>
  <path d="M12-196C22-192 32-180 32-162L22-150C10-154 8-176 12-196Z" fill="var(--paper)"/><path d="M8-200C22-196 36-184 30-168L22-176 16-164Z" fill="var(--ink)"/>
  <path d="M-10-130C-14-108-26-88-44-72M10-128C12-108 18-96 28-88" fill="none" stroke="var(--paper)" stroke-width="2.200" stroke-linecap="round"/>
  <g transform="translate(116 -144) rotate(64)">${penBlade(96)}<path d="M-3 0H3V96H-3Z" fill="var(--ink)"/></g>`;
export const slash = frame(
  640,
  420,
  `<rect width="640" height="420" fill="var(--paper)"/>${speedLines(640, 420, 70, 11)}
  <g filter="url(#rough)"><path d="M-40 392C160 420 470 384 610 60 640-20 690-40 700-60L700 40C640 260 420 450-40 452Z" fill="var(--ink)"/><path d="M-20 404C190 418 440 372 566 128 470 350 220 436-20 424Z" fill="var(--paper)"/></g>
  ${splatter(590, 90, 150, 46, 3)}
  <g transform="translate(250 372) scale(1.300)">${lunge}</g>`,
);

// HAKUSHI: the blank page. A mask with nothing on it.
const mask = `
  <path d="M0-120C58-120 88-78 86-18 84 48 44 108 0 126-44 108-84 48-86-18-88-78-58-120 0-120Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>
  <path d="M34-112C70-92 82-56 80-16 78 44 42 98 4 120 44 66 62-30 34-112Z" fill="url(#t1)"/>
  <path d="M-52-30C-40-36-24-36-14-30M14-30C26-36 42-36 52-30" stroke="var(--ink)" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M30-119L18-84 32-62 20-34 28-12M18-84L-2-74M20-34L42-20" stroke="var(--ink)" stroke-width="2.600" fill="none" stroke-linejoin="round"/>
  <text x="0" y="66" text-anchor="middle" font-family="'Times New Roman',Tinos,serif" font-size="15" fill="var(--ink)">unset</text>`;
export const hakushiMask = frame(
  400,
  400,
  `<rect width="400" height="400" fill="var(--ink)"/>
  <path d="M200 20C330 30 372 150 366 400H34C28 150 70 30 200 20Z" fill="var(--ink)" stroke="var(--paper)" stroke-width="2.400"/>
  <path d="M92 400C70 260 100 120 160 64M308 400C330 260 300 120 240 64M60 330C70 300 74 260 80 230M340 330c-10-30-14-70-20-100" stroke="var(--paper)" stroke-width="1.800" fill="none"/>
  <g transform="translate(200 206) scale(1.120)">${mask}</g>`,
);
export const hakushiCloak = (extra = '') => `
  <path d="M0-330C46-330 66-290 66-250 120-220 150-140 168-30L150-52 136-8 112-46 92 4 66-40 44 10 20-36-2 8-26-38-48 8-70-42-94 4-114-46-136-8-150-52-168-30C-150-140-120-220-66-250-66-290-46-330 0-330Z" fill="var(--ink)" stroke="var(--paper)" stroke-width="2.500"/>
  <path d="M-40-220C-60-150-74-90-92-30M40-220C60-150 74-90 92-30M0-190V-30" stroke="var(--paper)" stroke-width="1.600" fill="none"/>
  <g transform="translate(0 -268) scale(.42)">${mask}</g>${extra}`;
export const hakushi = frame(
  520,
  640,
  `<rect width="520" height="640" fill="var(--paper)"/>${focusLines(260, 210, 190, 560, 90, 31, 1)}
  <g fill="var(--paper)" stroke="var(--ink)" stroke-width="2.500"><path d="M40 90l70 18-14 60-70-18ZM410 60l64-20 18 58-64 20ZM30 330l58-24 22 54-58 24ZM430 300l70 12-10 60-70-12ZM90 520l66-8 6 58-66 8ZM392 500l54 26-24 52-54-26Z"/></g>
  <g transform="translate(260 640) scale(1.600)">${hakushiCloak()}</g>`,
);

// WAKU: the old panel master
export const waku = frame(
  420,
  420,
  `<rect width="420" height="420" fill="var(--paper)"/><path d="M0 0H420V420H0Z" fill="url(#t2)"/><path d="M0 300C120 250 300 250 420 300V420H0Z" fill="var(--paper)"/>
  <path d="M100 420C106 330 146 290 210 286S314 330 320 420Z" fill="var(--ink)"/>
  <path d="M150 210C150 290 180 326 210 330S270 290 270 210Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>
  <path d="M150 210C150 290 180 326 210 330V210Z" fill="url(#t2)"/>
  <path d="M176 284C182 330 196 368 210 386 224 368 238 330 244 284 230 276 220 282 210 282S190 276 176 284Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3.500"/>
  <path d="M196 294c2 26 6 48 12 66M224 294c-2 26-6 44-10 60" stroke="var(--ink)" stroke-width="1.800" fill="none"/>
  <path d="M170 250c12-7 24-6 32 0M224 250c10-6 22-6 32-1" stroke="var(--ink)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M206 246l6 22-10 3" stroke="var(--ink)" stroke-width="2.500" fill="none"/>
  <path d="M256 220l-16 44" stroke="var(--ink)" stroke-width="2.200"/>
  <path d="M210 84L382 214C300 246 120 246 38 214Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
  <path d="M210 84L38 214C80 230 130 236 180 238Z" fill="url(#t3)"/>
  <path d="M210 90L110 228M210 90L166 236M210 90L254 236M210 90L310 226M210 90L350 218" stroke="var(--ink)" stroke-width="1.800"/>
  <path d="M352 330C372 300 346 284 366 254 388 224 366 196 384 160" stroke="var(--paper)" stroke-width="9" fill="none" stroke-linecap="round" opacity=".95"/>`,
);

// BETA: the rival, who fills everything solid black
export const beta = frame(
  400,
  520,
  `<rect width="400" height="520" fill="var(--spot)"/>${splatter(210, 180, 260, 60, 17)}
  <path d="M20 520C40 430 90 396 150 384H254C316 396 362 430 382 520Z" fill="var(--ink)"/>
  <path d="M166 320H238V400L202 430 166 400Z" fill="var(--paper)"/><path d="M166 344C190 372 220 366 238 336V400L202 430 166 400Z" fill="url(#t3)"/>
  <path d="M126 170C122 250 136 304 164 334L204 364 246 334C274 304 286 250 282 170Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>
  <path d="M282 200C288 256 274 304 246 334L204 364 224 330C252 296 258 250 256 206Z" fill="url(#t1)"/>
  ${eye(162, 256, 0.34, true, 'b1', 0.62)}${eye(248, 256, 0.34, false, 'b2', 0.62)}${brow(160, 238, 0.4, true, 16)}${brow(250, 236, 0.4, false, 20)}
  <path d="M203 280l6 14-8 2M184 322C200 328 216 326 232 314" fill="none" stroke="var(--ink)" stroke-width="2.600" stroke-linecap="round"/>
  <path d="M112 240L96 176 74 180 98 130 70 108 118 92 108 48 156 66 178 18 208 58 256 22 262 70 312 60 296 104 338 122 306 146 324 192 298 184 290 244 278 196 262 214 256 172 226 208 214 164 184 212 172 168 146 206 138 176 126 206Z" fill="var(--ink)"/>
  <path d="M150 90l10 44M200 78l2 46M252 92l-8 42" stroke="var(--paper)" stroke-width="2.200"/>
  <path d="M132 400l72 60 70-60M204 460v60" stroke="var(--paper)" stroke-width="2.200" fill="none"/>`,
  'xMidYMin',
);
