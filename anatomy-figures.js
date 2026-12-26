/* Photoreal studio figures for the LVN trainer. Images are local; no external assets. */
(function (global) {
  'use strict';

  var SRC = {
    anterior: 'figures/anterior.jpg',
    posterior: 'figures/posterior.jpg',
    lateral: 'figures/lateral.jpg'
  };
  var NAT_W = 520;
  var NAT_H = 1080;

  function heightFor(width) {
    return width * NAT_H / NAT_W;
  }

  function image(view, x, y, w) {
    var h = heightFor(w);
    var href = SRC[view] || SRC.anterior;
    return (
      '<image class="fig-' + view + '" data-fig="' + view + '" href="' + href +
      '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" preserveAspectRatio="xMidYMid meet"/>'
    );
  }

  function anterior(p, x, y, w) {
    x = x == null ? 0 : x;
    y = y == null ? 0 : y;
    w = w == null ? 400 : w;
    return '<g class="fig-anterior" data-fig="anterior" data-prefix="' + (p || 'a') + '">' + image('anterior', x, y, w) + '</g>';
  }
  function posterior(p, x, y, w) {
    x = x == null ? 0 : x;
    y = y == null ? 0 : y;
    w = w == null ? 400 : w;
    return '<g class="fig-posterior" data-fig="posterior" data-prefix="' + (p || 'p') + '">' + image('posterior', x, y, w) + '</g>';
  }
  function lateral(p, x, y, w) {
    x = x == null ? 0 : x;
    y = y == null ? 0 : y;
    w = w == null ? 400 : w;
    return '<g class="fig-lateral" data-fig="lateral" data-prefix="' + (p || 'l') + '">' + image('lateral', x, y, w) + '</g>';
  }

  /* Map a native image pixel onto a placed figure. */
  function mapPoint(ox, oy, w, ix, iy) {
    var s = w / NAT_W;
    return [ox + ix * s, oy + iy * s];
  }

  global.LVNAnatomyFigures = {
    anterior: anterior,
    lateral: lateral,
    posterior: posterior,
    image: image,
    heightFor: heightFor,
    mapPoint: mapPoint,
    NAT_W: NAT_W,
    NAT_H: NAT_H,
    SRC: SRC
  };
})(window);
