// THE PAGE
// Base styles sit in a layer, so any CSS of a level or a player wins over them.
export const PAGE_WIDTH = 600;
export const PAGE_HEIGHT = 840;

export const PAGE_STYLE = `
:host{all:initial;display:block}
.defs{position:absolute}
@layer koma {
  .page,.page *,.page *::before,.page *::after{box-sizing:border-box;margin:0}
  .page{--paper:#f6f4ee;--ink:#15131f;--spot:#8a5cc9;position:relative;width:600px;height:840px;padding:30px;overflow:hidden;background:var(--paper);color:var(--ink);font:600 17px/1.32 'Klee One',cursive;text-align:left}
  .panel{position:relative;min-width:0;min-height:0;overflow:hidden;border:4px solid var(--ink);background:var(--paper)}
  .art{position:absolute;inset:0;display:block;width:100%;height:100%;transition:filter .5s}
  .bubble{position:absolute;z-index:4;width:max-content;max-width:236px;padding:17px 26px;font-size:20px;border:3px solid var(--ink);border-radius:50%;background:var(--paper);color:var(--ink);text-align:center;line-height:1.2}
  .bubble::before,.bubble::after{content:'';position:absolute;bottom:-17px;left:var(--tail,28%);width:20px;height:20px;background:var(--ink);clip-path:polygon(0 0,100% 0,18% 100%)}
  .bubble::after{bottom:-10px;margin-left:3px;width:14px;height:14px;background:var(--paper)}
  .cap{position:absolute;z-index:3;padding:5px 12px 6px;background:var(--ink);color:var(--paper);font:700 16px/1.4 'Zen Kaku Gothic New',sans-serif}
  .cap.light{background:var(--paper);color:var(--ink);border:3px solid var(--ink)}
  .sfx{position:absolute;z-index:3;font:400 72px/1 'Dela Gothic One',sans-serif;color:var(--ink);-webkit-text-stroke:9px var(--paper);paint-order:stroke;white-space:nowrap;pointer-events:none}
  .sfx.spot{color:var(--spot)}
  .cut{position:absolute;z-index:2;overflow:visible}
  .title{font:400 40px/1.05 'Dela Gothic One',sans-serif}
}
/* A panel that is not in place yet is only a blue pencil sketch */
.page [data-ok='0'] .art,.page .art[data-ok='0'],.sketch .art,.sketch .cut{filter:url(#pencil)}
.page [data-hit]{box-shadow:0 0 0 5px #3d8fe0}
.page [data-hit='bad']{box-shadow:0 0 0 5px #d92d20}
@media (prefers-reduced-motion:reduce){.page *,.page *::before,.page *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition:none!important}}
`;

// Turns black ink into blue pencil and leaves the paper alone
export const PENCIL = `<svg class="defs" width="0" height="0" aria-hidden="true"><filter id="pencil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".12 .3 .06 0 .52 .1 .26 .05 0 .59 .02 .08 .01 0 .89 0 0 0 1 0"/></filter></svg>`;
