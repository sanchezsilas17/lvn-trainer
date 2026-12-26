/* Self-contained shaded SVG mannequins for the Visual Anatomy Studio. No external assets. */
(function (global) {
  'use strict';

  function defs(p) {
    return (
      '<defs>' +
      '<linearGradient id="' + p + 'skin" x1="0.05" y1="0" x2="0.95" y2="0">' +
      '<stop offset="0" stop-color="#c4b0a2"/>' +
      '<stop offset="0.22" stop-color="#f0e6dc"/>' +
      '<stop offset="0.48" stop-color="#e2d3c6"/>' +
      '<stop offset="0.74" stop-color="#cbb8aa"/>' +
      '<stop offset="1" stop-color="#9a8476"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + p + 'skinV" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f6eee7"/>' +
      '<stop offset="0.4" stop-color="#e4d5c8"/>' +
      '<stop offset="1" stop-color="#bba898"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + p + 'lat" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#f3eae2"/>' +
      '<stop offset="0.35" stop-color="#dcccbd"/>' +
      '<stop offset="0.7" stop-color="#c0aa9b"/>' +
      '<stop offset="1" stop-color="#8d786a"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + p + 'limb" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#d8c8ba"/>' +
      '<stop offset="0.4" stop-color="#f2e8df"/>' +
      '<stop offset="1" stop-color="#b39e90"/>' +
      '</linearGradient>' +
      '<radialGradient id="' + p + 'hi" cx="36%" cy="26%" r="68%">' +
      '<stop offset="0" stop-color="#fffaf6" stop-opacity="0.9"/>' +
      '<stop offset="0.5" stop-color="#efe4da" stop-opacity="0.18"/>' +
      '<stop offset="1" stop-color="#8f7b6d" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="' + p + 'pec" cx="42%" cy="32%" r="70%">' +
      '<stop offset="0" stop-color="#f8f1ea"/>' +
      '<stop offset="0.65" stop-color="#dcccbd"/>' +
      '<stop offset="1" stop-color="#b39e90" stop-opacity="0.15"/>' +
      '</radialGradient>' +
      '<radialGradient id="' + p + 'sh" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0" stop-color="#3a2c24" stop-opacity="0.32"/>' +
      '<stop offset="1" stop-color="#3a2c24" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<filter id="' + p + 'soft"><feGaussianBlur stdDeviation="1.6"/></filter>' +
      '<filter id="' + p + 'glow" x="-50%" y="-50%" width="200%" height="200%">' +
      '<feGaussianBlur stdDeviation="2.4" result="b"/>' +
      '<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>' +
      '</filter>' +
      '</defs>'
    );
  }

  function anterior(p) {
    p = p || 'a';
    return (
      '<g class="fig-anterior" data-fig="anterior">' + defs(p) +
      '<ellipse cx="200" cy="798" rx="86" ry="11" fill="#000" opacity="0.38"/>' +

      /* unified body silhouette for continuous shading */
      '<path fill="url(#' + p + 'skin)" d="' +
      'M200 36' +
      'C226 36 246 56 248 84' +
      'C250 108 238 124 222 132' +
      'L220 150' +
      'C248 154 276 166 292 186' +
      'C308 206 314 232 308 254' +
      'C304 268 296 278 286 284' +
      'L292 292' +
      'C304 322 308 356 304 390' +
      'C302 412 296 430 288 444' +
      'C292 456 292 470 286 480' +
      'C278 492 264 494 254 486' +
      'C248 480 246 470 248 460' +
      'L252 444' +
      'C258 428 262 408 262 386' +
      'C262 356 258 328 254 304' +
      'C250 286 246 270 244 256' +
      'C240 278 238 304 240 332' +
      'C242 360 246 388 244 412' +
      'C242 436 236 456 228 470' +
      'L232 492' +
      'C236 530 238 572 236 612' +
      'C234 652 238 694 242 732' +
      'C244 750 248 764 246 776' +
      'C244 788 232 794 216 794' +
      'L198 792' +
      'C190 790 186 780 188 768' +
      'C192 736 194 696 194 656' +
      'C194 612 192 568 190 530' +
      'L188 492' +
      'L212 492' +
      'L210 530' +
      'C208 568 206 612 206 656' +
      'C206 696 208 736 212 768' +
      'C214 780 210 790 202 792' +
      'L184 794' +
      'C168 794 156 788 154 776' +
      'C152 764 156 750 158 732' +
      'C162 694 166 652 164 612' +
      'C162 572 164 530 168 492' +
      'L172 470' +
      'C164 456 158 436 156 412' +
      'C154 388 158 360 160 332' +
      'C162 304 160 278 156 256' +
      'C154 270 150 286 146 304' +
      'C142 328 138 356 138 386' +
      'C138 408 142 428 148 444' +
      'L152 460' +
      'C154 470 152 480 146 486' +
      'C136 494 122 492 114 480' +
      'C108 470 108 456 112 444' +
      'C104 430 98 412 96 390' +
      'C92 356 96 322 108 292' +
      'L114 284' +
      'C104 278 96 268 92 254' +
      'C86 232 92 206 108 186' +
      'C124 166 152 154 180 150' +
      'L178 132' +
      'C162 124 150 108 152 84' +
      'C154 56 174 36 200 36 Z"/>' +

      /* legs redrawn as overlapping shaded volumes so inner thigh reads */
      '<path fill="url(#' + p + 'limb)" d="M172 468 C164 518 160 572 162 624 C164 668 158 712 154 746 C152 762 160 776 176 778 L194 776 C202 774 206 762 204 748 C200 710 202 668 204 626 C206 574 204 520 198 468 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M228 468 C236 518 240 572 238 624 C236 668 242 712 246 746 C248 762 240 776 224 778 L206 776 C198 774 194 762 196 748 C200 710 198 668 196 626 C194 574 196 520 202 468 Z"/>' +
      '<path fill="url(#' + p + 'hi)" opacity="0.5" d="M176 492 C172 548 172 604 174 652 C176 694 172 734 170 756 L186 756 C188 724 190 676 190 626 C190 572 188 524 186 492 Z"/>' +
      '<path fill="url(#' + p + 'hi)" opacity="0.4" d="M224 492 C228 548 228 604 226 652 C224 694 228 734 230 756 L214 756 C212 724 210 676 210 626 C210 572 212 524 214 492 Z"/>' +
      '<ellipse cx="180" cy="626" rx="15" ry="13" fill="url(#' + p + 'pec)" opacity="0.75"/>' +
      '<ellipse cx="220" cy="626" rx="15" ry="13" fill="url(#' + p + 'pec)" opacity="0.75"/>' +

      /* feet */
      '<path fill="url(#' + p + 'skinV)" d="M150 750 C146 764 152 778 170 780 L198 778 C208 776 210 766 204 758 C196 750 176 746 160 748 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M250 750 C254 764 248 778 230 780 L202 778 C192 776 190 766 196 758 C204 750 224 746 240 748 Z"/>' +
      '<path d="M156 772 L154 780 M166 774 L166 782 M176 774 L178 782 M186 772 L190 780" stroke="#b39e90" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M244 772 L246 780 M234 774 L234 782 M224 774 L222 782 M214 772 L210 780" stroke="#a89284" stroke-width="1.6" stroke-linecap="round"/>' +

      /* torso overlay for pecs / abs */
      '<path fill="url(#' + p + 'skin)" d="M156 186 C142 198 136 220 140 244 C144 266 150 286 154 308 C156 332 154 360 160 386 C166 406 180 418 200 420 C220 418 234 406 240 386 C246 360 244 332 246 308 C250 286 256 266 260 244 C264 220 258 198 244 186 C230 174 216 168 200 168 C184 168 170 174 156 186 Z"/>' +
      '<ellipse cx="176" cy="226" rx="26" ry="20" fill="url(#' + p + 'pec)" opacity="0.9"/>' +
      '<ellipse cx="224" cy="226" rx="26" ry="20" fill="url(#' + p + 'pec)" opacity="0.9"/>' +
      '<path d="M200 204 L200 300" stroke="#b39e90" stroke-width="1.3" opacity="0.4"/>' +
      '<path d="M184 308 Q200 316 216 308" fill="none" stroke="#b39e90" stroke-width="1.15" opacity="0.38"/>' +
      '<path d="M182 328 Q200 336 218 328" fill="none" stroke="#b39e90" stroke-width="1.15" opacity="0.34"/>' +
      '<path d="M184 348 Q200 356 216 348" fill="none" stroke="#b39e90" stroke-width="1.15" opacity="0.3"/>' +
      '<ellipse cx="200" cy="372" rx="3.6" ry="4.4" fill="#a89284" opacity="0.6"/>' +
      '<path d="M166 184 Q200 196 234 184" fill="none" stroke="#d8c8ba" stroke-width="3.2" opacity="0.5"/>' +
      '<ellipse cx="200" cy="400" rx="34" ry="11" fill="url(#' + p + 'sh)"/>' +

      /* neck + head */
      '<path fill="url(#' + p + 'skinV)" d="M186 128 C186 142 186 154 184 166 C192 174 208 174 216 166 C214 154 214 142 214 128 C206 134 194 134 186 128 Z"/>' +
      '<ellipse cx="200" cy="154" rx="18" ry="9" fill="url(#' + p + 'sh)" opacity="0.4"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M200 34 C226 34 244 54 246 82 C248 104 238 120 222 128 C214 132 206 134 200 134 C194 134 186 132 178 128 C162 120 152 104 154 82 C156 54 174 34 200 34 Z"/>' +
      '<ellipse cx="200" cy="74" rx="28" ry="34" fill="url(#' + p + 'hi)" opacity="0.72"/>' +
      '<ellipse cx="158" cy="90" rx="6.5" ry="11" fill="#cbb8aa"/>' +
      '<ellipse cx="242" cy="90" rx="6.5" ry="11" fill="#b39e90"/>' +
      '<ellipse cx="158" cy="90" rx="3" ry="6" fill="#a89284" opacity="0.45"/>' +
      '<ellipse cx="242" cy="90" rx="3" ry="6" fill="#8f7b6d" opacity="0.45"/>' +
      /* brows / eyes / nose / mouth */
      '<path d="M176 74 Q186 70 194 74" fill="none" stroke="#8f7b6d" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>' +
      '<path d="M206 74 Q214 70 224 74" fill="none" stroke="#8f7b6d" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>' +
      '<ellipse cx="186" cy="84" rx="7" ry="4.2" fill="#6f5c50" opacity="0.55"/>' +
      '<ellipse cx="214" cy="84" rx="7" ry="4.2" fill="#6f5c50" opacity="0.55"/>' +
      '<ellipse cx="187.5" cy="83.2" rx="2.2" ry="2.2" fill="#2c241f" opacity="0.7"/>' +
      '<ellipse cx="215.5" cy="83.2" rx="2.2" ry="2.2" fill="#2c241f" opacity="0.7"/>' +
      '<path d="M200 86 C198 96 196 102 194 106 C198 108 202 108 206 106 C204 102 202 96 200 86 Z" fill="#c2ae9f" opacity="0.85"/>' +
      '<path d="M190 116 Q200 121 210 116" fill="none" stroke="#8a7062" stroke-width="1.7" stroke-linecap="round"/>' +
      '<path d="M192 118 Q200 122 208 118" fill="none" stroke="#c9a090" stroke-width="1.2" opacity="0.5"/>' +

      /* arms overlay */
      '<path fill="url(#' + p + 'limb)" d="M150 186 C122 194 100 214 92 240 C86 260 90 282 100 296 L120 288 C114 272 116 254 124 238 C132 220 148 208 164 202 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M250 186 C278 194 300 214 308 240 C314 260 310 282 300 296 L280 288 C286 272 284 254 276 238 C268 220 252 208 236 202 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M100 294 C94 324 92 358 96 390 C98 410 104 428 112 440 L132 432 C126 416 122 396 122 372 C122 344 124 318 122 296 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M300 294 C306 324 308 358 304 390 C302 410 296 428 288 440 L268 432 C274 416 278 396 278 372 C278 344 276 318 278 296 Z"/>' +
      '<ellipse cx="108" cy="292" rx="12" ry="10" fill="url(#' + p + 'pec)" opacity="0.55"/>' +
      '<ellipse cx="292" cy="292" rx="12" ry="10" fill="url(#' + p + 'pec)" opacity="0.55"/>' +
      '<path fill="url(#' + p + 'hi)" opacity="0.38" d="M104 306 C100 338 100 370 104 400 L118 396 C116 368 116 336 118 308 Z"/>' +
      '<path fill="url(#' + p + 'hi)" opacity="0.32" d="M296 306 C300 338 300 370 296 400 L282 396 C284 368 284 336 282 308 Z"/>' +

      /* hands with fingers, palms forward */
      '<path fill="url(#' + p + 'skinV)" d="M108 436 C100 442 96 454 98 466 C100 476 108 482 118 482 L132 480 C140 476 144 466 142 456 C140 446 132 438 122 436 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M292 436 C300 442 304 454 302 466 C300 476 292 482 282 482 L268 480 C260 476 256 466 258 456 C260 446 268 438 278 436 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M100 468 C96 476 96 486 100 492 C104 496 110 494 112 488 L114 470 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M112 470 C110 480 110 492 114 498 C118 502 124 500 124 492 L124 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M124 470 C124 482 124 494 128 498 C132 502 138 498 136 490 L134 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M134 466 C136 476 138 486 142 490 C146 492 150 488 148 480 L144 464 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M98 450 C90 448 86 454 88 462 C90 468 96 470 102 466 L106 456 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M300 468 C304 476 304 486 300 492 C296 496 290 494 288 488 L286 470 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M288 470 C290 480 290 492 286 498 C282 502 276 500 276 492 L276 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M276 470 C276 482 276 494 272 498 C268 502 262 498 264 490 L266 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M266 466 C264 476 262 486 258 490 C254 492 250 488 252 480 L256 464 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M302 450 C310 448 314 454 312 462 C310 468 304 470 298 466 L294 456 Z"/>' +

      '<ellipse cx="148" cy="248" rx="9" ry="26" fill="url(#' + p + 'sh)" opacity="0.5"/>' +
      '<ellipse cx="252" cy="248" rx="9" ry="26" fill="url(#' + p + 'sh)" opacity="0.5"/>' +
      '</g>'
    );
  }

  function lateral(p) {
    p = p || 'l';
    return (
      '<g class="fig-lateral" data-fig="lateral">' + defs(p) +
      '<ellipse cx="150" cy="798" rx="70" ry="11" fill="#000" opacity="0.38"/>' +

      /* far leg */
      '<path fill="#9c887a" opacity="0.55" d="M168 470 C174 528 176 586 172 636 C170 676 174 716 178 748 L198 748 C194 710 192 670 194 630 C196 576 194 522 190 470 Z"/>' +

      /* near leg */
      '<path fill="url(#' + p + 'lat)" d="M142 466 C132 522 128 578 132 630 C134 672 126 714 122 748 C120 764 130 778 148 780 L176 776 C188 772 190 758 186 744 C182 708 186 668 188 628 C190 574 186 520 180 466 Z"/>' +
      '<ellipse cx="154" cy="628" rx="15" ry="13" fill="url(#' + p + 'pec)" opacity="0.7"/>' +
      '<path fill="url(#' + p + 'hi)" opacity="0.4" d="M140 500 C136 556 136 612 140 660 C142 700 136 740 134 758 L150 758 C152 726 154 676 154 626 C154 572 152 528 150 500 Z"/>' +

      /* foot */
      '<path fill="url(#' + p + 'skinV)" d="M122 750 C104 754 78 760 68 770 C62 778 72 786 92 784 L160 778 C176 776 182 764 172 754 C160 746 140 746 122 750 Z"/>' +
      '<path d="M74 776 L70 784 M86 778 L84 786 M98 778 L98 786 M110 776 L112 784" stroke="#b39e90" stroke-width="1.5" stroke-linecap="round"/>' +

      /* pelvis + buttock */
      '<path fill="url(#' + p + 'lat)" d="M136 388 C128 416 132 448 146 468 L188 468 C204 446 210 414 200 388 C182 404 154 404 136 388 Z"/>' +
      '<ellipse cx="196" cy="428" rx="24" ry="30" fill="#b79f90"/>' +
      '<ellipse cx="200" cy="424" rx="14" ry="20" fill="url(#' + p + 'hi)" opacity="0.35"/>' +

      /* torso profile */
      '<path fill="url(#' + p + 'lat)" d="M148 168 C128 180 118 206 122 234 C126 256 132 276 130 300 C128 328 132 356 138 384 C144 402 162 412 182 410 C204 406 214 386 216 358 C218 326 214 298 218 272 C224 244 230 214 220 190 C210 170 188 160 168 162 C158 164 152 166 148 168 Z"/>' +
      '<path fill="url(#' + p + 'hi)" opacity="0.5" d="M132 214 C126 240 128 268 134 292 C142 274 144 246 140 220 Z"/>' +
      '<path d="M136 304 Q144 344 142 380" fill="none" stroke="#a89284" stroke-width="1.4" opacity="0.4"/>' +
      '<path d="M204 186 Q214 270 208 368" fill="none" stroke="#8f7b6d" stroke-width="2.2" opacity="0.28"/>' +

      /* neck */
      '<path fill="url(#' + p + 'skinV)" d="M158 124 C154 142 152 156 150 170 C164 180 184 178 196 168 C198 152 200 138 198 124 C186 132 170 132 158 124 Z"/>' +

      /* head profile facing left */
      '<path fill="url(#' + p + 'skinV)" d="' +
      'M176 38 C206 36 230 56 234 86 C236 108 226 126 208 134 C196 140 180 138 168 128' +
      'C160 122 154 112 152 102 L142 98 C134 96 130 90 134 84 C138 78 146 78 152 82' +
      'C154 60 162 42 176 38 Z"/>' +
      '<ellipse cx="200" cy="76" rx="24" ry="30" fill="url(#' + p + 'hi)" opacity="0.55"/>' +
      /* brow / eye / nose / lips / chin / ear */
      '<path d="M148 78 Q160 72 172 78" fill="none" stroke="#8f7b6d" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>' +
      '<ellipse cx="158" cy="88" rx="6" ry="3.6" fill="#6f5c50" opacity="0.55"/>' +
      '<ellipse cx="159" cy="87.4" rx="1.8" ry="1.8" fill="#2c241f" opacity="0.7"/>' +
      '<path d="M142 90 C136 92 134 96 136 100 C140 102 146 100 148 96" fill="#d2c0b2"/>' +
      '<path d="M140 112 Q150 118 160 112" fill="none" stroke="#8a7062" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M150 124 Q160 130 172 124" fill="none" stroke="#a89284" stroke-width="1.4" opacity="0.45"/>' +
      '<ellipse cx="214" cy="92" rx="7" ry="12" fill="#b39e90"/>' +
      '<ellipse cx="214" cy="92" rx="3.2" ry="6.5" fill="#8f7b6d" opacity="0.4"/>' +

      /* arm */
      '<path fill="url(#' + p + 'lat)" d="M196 186 C214 194 226 214 228 238 C230 260 224 282 214 298 L194 292 C200 274 202 252 198 232 C194 214 186 202 176 196 Z"/>' +
      '<path fill="url(#' + p + 'lat)" d="M194 294 C188 324 186 358 190 390 C192 410 198 426 206 438 L226 430 C220 414 216 394 216 370 C216 342 218 316 214 296 Z"/>' +
      '<ellipse cx="206" cy="294" rx="11" ry="9" fill="url(#' + p + 'pec)" opacity="0.5"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M204 434 C196 442 194 456 200 468 C206 478 220 480 228 472 C236 464 236 450 230 440 C224 432 212 428 204 434 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M202 464 C198 474 198 484 202 490 C206 494 212 492 212 484 L212 466 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M212 466 C212 478 212 488 216 492 C220 496 226 492 224 484 L222 468 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M222 464 C224 474 226 484 230 488 C234 490 238 486 236 478 L232 464 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M200 448 C192 446 188 452 190 460 C192 466 198 468 204 464 Z"/>' +
      '</g>'
    );
  }

  function posterior(p) {
    p = p || 'p';
    return (
      '<g class="fig-posterior" data-fig="posterior">' + defs(p) +
      '<ellipse cx="200" cy="798" rx="86" ry="11" fill="#000" opacity="0.38"/>' +
      '<path fill="url(#' + p + 'limb)" d="M172 468 C164 518 160 572 162 624 C164 668 158 712 154 746 C152 762 160 776 176 778 L194 776 C202 774 206 762 204 748 C200 710 202 668 204 626 C206 574 204 520 198 468 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M228 468 C236 518 240 572 238 624 C236 668 242 712 246 746 C248 762 240 776 224 778 L206 776 C198 774 194 762 196 748 C200 710 198 668 196 626 C194 574 196 520 202 468 Z"/>' +
      '<ellipse cx="180" cy="626" rx="15" ry="13" fill="#c2ae9f" opacity="0.75"/>' +
      '<ellipse cx="220" cy="626" rx="15" ry="13" fill="#c2ae9f" opacity="0.75"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M150 750 C146 764 152 778 170 780 L198 778 C208 776 210 766 204 758 C196 750 176 746 160 748 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M250 750 C254 764 248 778 230 780 L202 778 C192 776 190 766 196 758 C204 750 224 746 240 748 Z"/>' +
      '<path fill="url(#' + p + 'skin)" d="M154 386 C144 416 150 450 168 470 L232 470 C250 450 256 416 246 386 C228 404 214 414 200 414 C186 414 172 404 154 386 Z"/>' +
      '<ellipse cx="176" cy="430" rx="26" ry="28" fill="#d2c0b2" opacity="0.7"/>' +
      '<ellipse cx="224" cy="430" rx="26" ry="28" fill="#bba898" opacity="0.7"/>' +
      '<path fill="url(#' + p + 'skin)" d="M156 186 C142 198 136 220 140 244 C144 266 150 286 154 308 C156 332 154 360 160 386 C166 406 180 418 200 420 C220 418 234 406 240 386 C246 360 244 332 246 308 C250 286 256 266 260 244 C264 220 258 198 244 186 C230 174 216 168 200 168 C184 168 170 174 156 186 Z"/>' +
      '<path d="M166 210 Q180 250 170 286" fill="none" stroke="#a89284" stroke-width="3.2" opacity="0.5"/>' +
      '<path d="M234 210 Q220 250 230 286" fill="none" stroke="#a89284" stroke-width="3.2" opacity="0.5"/>' +
      '<path d="M200 174 L200 404" stroke="#8f7b6d" stroke-width="3.2" opacity="0.42"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M186 128 C186 142 186 154 184 166 C192 174 208 174 216 166 C214 154 214 142 214 128 C206 134 194 134 186 128 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M200 34 C226 34 244 54 246 82 C248 104 238 120 222 128 C214 132 206 134 200 134 C194 134 186 132 178 128 C162 120 152 104 154 82 C156 54 174 34 200 34 Z"/>' +
      '<ellipse cx="200" cy="74" rx="26" ry="32" fill="url(#' + p + 'hi)" opacity="0.4"/>' +
      '<ellipse cx="158" cy="90" rx="6.5" ry="11" fill="#cbb8aa"/>' +
      '<ellipse cx="242" cy="90" rx="6.5" ry="11" fill="#b39e90"/>' +
      '<path fill="url(#' + p + 'limb)" d="M150 186 C122 194 100 214 92 240 C86 260 90 282 100 296 L120 288 C114 272 116 254 124 238 C132 220 148 208 164 202 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M250 186 C278 194 300 214 308 240 C314 260 310 282 300 296 L280 288 C286 272 284 254 276 238 C268 220 252 208 236 202 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M100 294 C94 324 92 358 96 390 C98 410 104 428 112 440 L132 432 C126 416 122 396 122 372 C122 344 124 318 122 296 Z"/>' +
      '<path fill="url(#' + p + 'limb)" d="M300 294 C306 324 308 358 304 390 C302 410 296 428 288 440 L268 432 C274 416 278 396 278 372 C278 344 276 318 278 296 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M108 436 C100 442 96 454 98 466 C100 476 108 482 118 482 L132 480 C140 476 144 466 142 456 C140 446 132 438 122 436 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M292 436 C300 442 304 454 302 466 C300 476 292 482 282 482 L268 480 C260 476 256 466 258 456 C260 446 268 438 278 436 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M100 468 C96 476 96 486 100 492 C104 496 110 494 112 488 L114 470 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M112 470 C110 480 110 492 114 498 C118 502 124 500 124 492 L124 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M124 470 C124 482 124 494 128 498 C132 502 138 498 136 490 L134 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M134 466 C136 476 138 486 142 490 C146 492 150 488 148 480 L144 464 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M300 468 C304 476 304 486 300 492 C296 496 290 494 288 488 L286 470 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M288 470 C290 480 290 492 286 498 C282 502 276 500 276 492 L276 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M276 470 C276 482 276 494 272 498 C268 502 262 498 264 490 L266 472 Z"/>' +
      '<path fill="url(#' + p + 'skinV)" d="M266 466 C264 476 262 486 258 490 C254 492 250 488 252 480 L256 464 Z"/>' +
      '</g>'
    );
  }

  global.LVNAnatomyFigures = {
    anterior: anterior,
    lateral: lateral,
    posterior: posterior
  };
})(window);
