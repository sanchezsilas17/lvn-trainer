/* Visual Anatomy Studio for the LVN Head-to-Toe Assessment Trainer. */
(function (global) {
  'use strict';

  var COLORS = [
    { id: 'white', hex: '#ffffff' },
    { id: 'cyan', hex: '#5ce1ff' },
    { id: 'pink', hex: '#ff6b9d' },
    { id: 'gold', hex: '#ffd166' },
    { id: 'red', hex: '#ff4d4d' }
  ];

  var TERMS = {
    right: { t: 'Right', m: 'The patient\'s right side. In anatomical position this is the viewer\'s left when looking at the front of the patient.', c: 'Always document wounds, pulses, and lung sounds as the patient\'s right or left, never the nurse\'s.' },
    left: { t: 'Left', m: 'The patient\'s left side. In anatomical position this is the viewer\'s right when looking at the front of the patient.', c: 'The PMI and mitral auscultation site are on the patient\'s left chest.' },
    midline: { t: 'Midline', m: 'An imaginary vertical line dividing the body into equal right and left halves.', c: 'The trachea should sit at midline; deviation can signal a tension pneumothorax or mass.' },
    medial: { t: 'Medial', m: 'Closer to the midline of the body.', c: 'The carotid pulse is palpated medial to the sternocleidomastoid, one side at a time.' },
    lateral: { t: 'Lateral', m: 'Farther from the midline; toward the side.', c: 'The radial pulse is on the lateral (thumb) side of the wrist.' },
    proxArm: { t: 'Proximal (arm)', m: 'Closer to the point of attachment. On the arm, the shoulder is proximal to the elbow.', c: 'A BP cuff is placed on the proximal arm, above the antecubital fossa.' },
    distArm: { t: 'Distal (arm)', m: 'Farther from the point of attachment. The fingers are distal to the wrist.', c: 'Check capillary refill and sensation distal to a cast or restraint.' },
    proxLeg: { t: 'Proximal (leg)', m: 'Closer to the hip attachment. The thigh is proximal to the knee.', c: 'Femoral pulse and groin checks are proximal landmarks on the lower limb.' },
    distLeg: { t: 'Distal (leg)', m: 'Farther from the hip. The foot is distal to the ankle.', c: 'Always assess distal pulses and warmth when a leg is swollen or after vascular surgery.' },
    superior: { t: 'Superior', m: 'Toward the head; above another structure.', c: 'The lungs\' apices are superior to the clavicles; listen above the clavicle for upper-lobe sounds.' },
    inferior: { t: 'Inferior', m: 'Toward the feet; below another structure.', c: 'The liver sits inferior to the diaphragm in the right upper quadrant.' },
    anterior: { t: 'Anterior (Ventral)', m: 'Toward the front of the body.', c: 'Anterior chest auscultation covers the front lung fields and the precordium.' },
    posterior: { t: 'Posterior (Dorsal)', m: 'Toward the back of the body.', c: 'Posterior lung bases are a high-yield site for crackles in heart failure.' },
    sagittal: { t: 'Sagittal plane', m: 'A vertical plane dividing the body into right and left parts.', c: 'A midsagittal (median) plane is the special sagittal plane that runs on the midline.' },
    midsagittal: { t: 'Midsagittal plane', m: 'The sagittal plane exactly on the midline, creating equal right and left halves.', c: 'The nasal septum and umbilicus are midsagittal landmarks used in assessment.' },
    frontal: { t: 'Frontal (Coronal) plane', m: 'A vertical plane dividing the body into anterior and posterior parts.', c: 'Shoulder abduction and adduction occur in the frontal plane.' },
    transverse: { t: 'Transverse (Horizontal) plane', m: 'A horizontal plane dividing the body into superior and inferior parts.', c: 'CT "slices" are transverse images; abdominal girth is measured in a transverse plane.' },
    cranial: { t: 'Cranial cavity', m: 'Dorsal cavity that houses the brain, formed by the skull.', c: 'A sudden change in LOC can signal rising pressure in the cranial cavity.' },
    spinal: { t: 'Spinal (vertebral) cavity', m: 'Dorsal cavity that houses the spinal cord.', c: 'After spinal injury, keep the head and neck aligned to protect this cavity.' },
    thoracic: { t: 'Thoracic cavity', m: 'Ventral cavity above the diaphragm; contains heart and lungs.', c: 'Unequal chest rise or absent breath sounds point to a thoracic problem such as pneumothorax.' },
    abdominal: { t: 'Abdominal cavity', m: 'Ventral cavity below the diaphragm; contains most digestive organs, spleen, and kidneys.', c: 'Auscultate the abdomen before percussion and palpation so bowel sounds are not altered.' },
    pelvic: { t: 'Pelvic cavity', m: 'Inferior ventral cavity; contains bladder, reproductive organs, and rectum.', c: 'Bladder distention is a common pelvic finding; check voiding and suprapubic fullness.' },
    ruq: { t: 'Right upper quadrant (RUQ)', m: 'Liver, gallbladder, hepatic flexure, part of pancreas and duodenum.', c: 'Murphy sign: pain on inspiration while palpating the RUQ suggests cholecystitis.' },
    luq: { t: 'Left upper quadrant (LUQ)', m: 'Stomach, spleen, splenic flexure, body/tail of pancreas.', c: 'A palpable spleen is abnormal; avoid vigorous palpation.' },
    rlq: { t: 'Right lower quadrant (RLQ)', m: 'Cecum, appendix, right ovary/tube, right ureter.', c: 'McBurney point tenderness in the RLQ is a classic appendicitis clue.' },
    llq: { t: 'Left lower quadrant (LLQ)', m: 'Sigmoid and descending colon, left ovary/tube, left ureter.', c: 'LLQ pain with fever can suggest diverticulitis; report guarding or rigidity.' },
    rh: { t: 'Right hypochondriac', m: 'Upper right abdominal region under the ribs; liver and gallbladder.', c: 'RUQ/right hypochondriac tenderness with jaundice needs prompt reporting.' },
    epigastric: { t: 'Epigastric', m: 'Upper middle region below the sternum; stomach and pancreas area.', c: 'Epigastric pain radiating to the back can suggest pancreatitis; keep NPO per order.' },
    lh: { t: 'Left hypochondriac', m: 'Upper left abdominal region under the ribs; spleen and stomach.', c: 'LUQ/left hypochondriac trauma raises concern for splenic injury.' },
    rlumb: { t: 'Right lumbar', m: 'Middle right region; ascending colon and right kidney.', c: 'Right flank pain with fever may relate to kidney infection; check CVA tenderness from the back.' },
    umbilical: { t: 'Umbilical', m: 'Central region around the navel; small intestine.', c: 'Cullen sign is periumbilical bruising and can signal internal bleeding.' },
    llumb: { t: 'Left lumbar', m: 'Middle left region; descending colon and left kidney.', c: 'Left flank findings pair with posterior CVA assessment.' },
    ril: { t: 'Right iliac (inguinal)', m: 'Lower right region; cecum and appendix.', c: 'Same high-yield area as RLQ for appendicitis watch.' },
    hypogastric: { t: 'Hypogastric (pubic)', m: 'Lower middle region; bladder and uterus.', c: 'Suprapubic tenderness or a firm bladder suggests urinary retention.' },
    lil: { t: 'Left iliac (inguinal)', m: 'Lower left region; sigmoid colon.', c: 'Same high-yield area as LLQ for diverticular pain.' },
    aortic: { t: 'Aortic area', m: '2nd intercostal space, right sternal border. S2 is often loudest here.', c: 'Listen with the diaphragm; note extra sounds or a murmur radiating to the neck.' },
    pulmonic: { t: 'Pulmonic area', m: '2nd intercostal space, left sternal border.', c: 'Compare S2 splitting here; report new loud murmurs per protocol.' },
    erb: { t: 'Erb point', m: '3rd intercostal space, left sternal border.', c: 'Useful for hearing aortic or pulmonic murmurs that radiate.' },
    tricuspid: { t: 'Tricuspid area', m: '4th–5th intercostal space, left lower sternal border.', c: 'Right-sided murmurs are often heard best here.' },
    mitral: { t: 'Mitral / apical (PMI)', m: '5th intercostal space, left midclavicular line. Count the apical pulse a full 60 seconds.', c: 'Obtain the apical pulse before digoxin and other cardiac drugs per order.' },
    lungA: { t: 'Anterior lung field', m: 'Front chest sites from above the clavicle to the 6th rib.', c: 'Compare side to side; vesicular sounds are normal over most lung fields.' },
    lungP: { t: 'Posterior lung base', m: 'Lower back lung fields, about T10.', c: 'Bibasilar crackles are classic with fluid overload.' },
    carotid: { t: 'Carotid pulse', m: 'Medial to the SCM in the neck. Palpate one side at a time.', c: 'Never palpate both carotids together; that can drop cerebral blood flow.' },
    brachial: { t: 'Brachial pulse', m: 'Medial antecubital fossa, medial to the biceps tendon.', c: 'Used for blood pressure and infant CPR pulse checks.' },
    radial: { t: 'Radial pulse', m: 'Thumb side of the inner wrist.', c: 'Count 30 seconds × 2, or a full 60 seconds if irregular. Never use your thumb.' },
    femoral: { t: 'Femoral pulse', m: 'Groin, midway between ASIS and pubic symphysis.', c: 'After femoral catheterization, check the site and distal perfusion per policy.' },
    pt: { t: 'Posterior tibial pulse', m: 'Behind the medial malleolus.', c: 'If dorsalis pedis is hard to find, check posterior tibial on both feet.' },
    dp: { t: 'Dorsalis pedis pulse', m: 'Top of the foot, lateral to the great-toe extensor tendon.', c: 'Count pedal pulses when circulation is a concern (diabetes, post-op vascular).' },
    perrla: { t: 'Pupils / PERRLA', m: 'Pupils Equal, Round, Reactive to Light and Accommodation.', c: 'Unequal or fixed pupils can signal a neurologic emergency; report immediately.' },
    cn7: { t: 'Facial symmetry (CN VII)', m: 'Smile, frown, raise brows, puff cheeks; both sides should match.', c: 'Sudden facial droop is a FAST stroke sign. Time of onset matters.' },
    trachea: { t: 'Trachea midline', m: 'Windpipe should sit midline above the sternal notch.', c: 'Tracheal deviation is an emergency finding with possible tension pneumothorax.' }
  };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function btn(label, cls, fn, attrs) {
    var b = el('button', cls || '', label);
    b.type = 'button';
    if (attrs) Object.keys(attrs).forEach(function (k) { b.setAttribute(k, attrs[k]); });
    b.addEventListener('click', fn);
    return b;
  }
  function storeGet(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function storeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) { /* ignore */ }
  }

  var state = {
    view: 'directional',
    sub: 'cavities',
    interact: 'annotate',
    tool: 'pen',
    color: '#5ce1ff',
    size: 4,
    labels: true,
    zoom: 1,
    strokes: [],
    redo: [],
    drawing: null,
    revealed: {},
    quiz: null,
    score: { correct: 0, total: 0, streak: 0, best: 0 },
    voiceUrl: null,
    rec: null,
    chunks: [],
    mounted: false
  };

  function scoreKey() { return 'lvn_studio_score_v1'; }
  function sheetKey() { return 'lvn_studio_sheet_' + state.view + '_' + state.sub; }
  function loadScore() {
    var raw = storeGet(scoreKey()), o;
    if (!raw) return;
    try {
      o = JSON.parse(raw);
      if (o) {
        state.score.correct = +o.correct || 0;
        state.score.total = +o.total || 0;
        state.score.streak = +o.streak || 0;
        state.score.best = +o.best || 0;
      }
    } catch (e) { /* ignore */ }
  }
  function saveScore() { storeSet(scoreKey(), JSON.stringify(state.score)); }

  function arrow(x1, y1, x2, y2) {
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var hx = 12, hy = 6;
    var p1x = x2 - hx * Math.cos(ang) + hy * Math.sin(ang);
    var p1y = y2 - hx * Math.sin(ang) - hy * Math.cos(ang);
    var p2x = x2 - hx * Math.cos(ang) - hy * Math.sin(ang);
    var p2y = y2 - hx * Math.sin(ang) + hy * Math.cos(ang);
    return '<line class="vas-arrow" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>' +
      '<polygon class="vas-arrow-head" points="' + x2 + ',' + y2 + ' ' + p1x + ',' + p1y + ' ' + p2x + ',' + p2y + '"/>';
  }
  function chip(x, y, w, text) {
    var h = 26;
    return '<rect class="vas-label-chip" x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="13"/>' +
      '<text class="vas-label-text" x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + text + '</text>';
  }
  function hotspot(id, x, y, r) {
    return '<g class="vas-hot" data-hot="' + id + '" tabindex="0" role="button" aria-label="' + (TERMS[id] ? TERMS[id].t : id) + '">' +
      '<circle class="pin" cx="' + x + '" cy="' + y + '" r="' + (r || 16) + '"/>' +
      '</g>';
  }

  function figPt(ox, oy, w, ix, iy) {
    return global.LVNAnatomyFigures.mapPoint(ox, oy, w, ix, iy);
  }

  function directionalScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var mobile = window.innerWidth < 760;
    var vb = mobile ? '0 0 440 1080' : '0 0 1080 560';
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" role="img" aria-label="Directional terms and anatomical position">';
    if (mobile) {
      var aw = 300, ax = 70, ay = 18;
      var lw = 300, lx = 70, ly = 560;
      var ac = figPt(ax, ay, aw, 260, 38);
      var mid = figPt(ax, ay, aw, 260, 308);
      var med = figPt(ax, ay, aw, 228, 308);
      var lat = figPt(ax, ay, aw, 328, 308);
      var proxA = figPt(ax, ay, aw, 382, 238);
      var distA = figPt(ax, ay, aw, 78, 558);
      var proxL = figPt(ax, ay, aw, 328, 648);
      var distL = figPt(ax, ay, aw, 302, 1008);
      var lHead = figPt(lx, ly, lw, 363, 38);
      var lChest = figPt(lx, ly, lw, 291, 288);
      var lBack = figPt(lx, ly, lw, 431, 288);
      s += '<rect width="440" height="1080" fill="#05080f"/>';
      s += F.anterior('da', ax, ay, aw);
      s += F.lateral('dl', lx, ly, lw);
      s += '<text x="220" y="530" text-anchor="middle" fill="#7f93ad" font-size="16">ANTERIOR · anatomical position</text>';
      s += '<text x="220" y="1064" text-anchor="middle" fill="#7f93ad" font-size="16">LATERAL · left side</text>';
      s += '<path class="vas-midline" d="M' + ac[0] + ' ' + (ay + 20) + ' L' + ac[0] + ' ' + (ay + F.heightFor(aw) - 20) + '"/>';
      if (labels) {
        s += chip(ac[0] - 90, ac[1], 78, 'Right') + arrow(ac[0] - 50, ac[1], ac[0] - 18, ac[1]);
        s += chip(ac[0] + 90, ac[1], 70, 'Left') + arrow(ac[0] + 54, ac[1], ac[0] + 18, ac[1]);
        s += chip(ac[0], mid[1] - 36, 92, 'Midline');
        s += chip(med[0] - 70, med[1], 86, 'Medial') + arrow(med[0] - 28, med[1], med[0], med[1]);
        s += chip(lat[0] + 70, lat[1], 86, 'Lateral') + arrow(lat[0] + 28, lat[1], lat[0], lat[1]);
        s += chip(proxA[0] + 8, proxA[1] - 28, 110, 'Proximal') + arrow(proxA[0], proxA[1] + 8, proxA[0], proxA[1] - 8);
        s += chip(distA[0] - 10, distA[1] + 28, 90, 'Distal') + arrow(distA[0], distA[1] + 8, distA[0], distA[1]);
        s += chip(proxL[0] + 20, proxL[1], 110, 'Proximal');
        s += chip(distL[0] + 10, distL[1] + 18, 90, 'Distal');
        s += chip(lHead[0] + 110, lHead[1], 100, 'Superior') + arrow(lHead[0] + 58, lHead[1] + 18, lHead[0] + 58, lHead[1] - 8);
        s += chip(lHead[0] + 110, lHead[1] + 150, 100, 'Inferior') + arrow(lHead[0] + 58, lHead[1] + 120, lHead[0] + 58, lHead[1] + 160);
        s += chip(lChest[0] - 80, lChest[1], 110, 'Anterior') + arrow(lChest[0] - 24, lChest[1], lChest[0], lChest[1]);
        s += chip(lBack[0] + 80, lBack[1], 120, 'Posterior') + arrow(lBack[0] + 24, lBack[1], lBack[0], lBack[1]);
      }
      s += hotspot('right', ac[0] - 18, ac[1]);
      s += hotspot('left', ac[0] + 18, ac[1]);
      s += hotspot('midline', mid[0], mid[1]);
      s += hotspot('medial', med[0], med[1]);
      s += hotspot('lateral', lat[0], lat[1]);
      s += hotspot('proxArm', proxA[0], proxA[1]);
      s += hotspot('distArm', distA[0], distA[1]);
      s += hotspot('proxLeg', proxL[0], proxL[1]);
      s += hotspot('distLeg', distL[0], distL[1]);
      s += hotspot('superior', lHead[0] + 58, lHead[1]);
      s += hotspot('inferior', lHead[0] + 58, lHead[1] + 150);
      s += hotspot('anterior', lChest[0], lChest[1]);
      s += hotspot('posterior', lBack[0], lBack[1]);
      s += '</svg>';
      return s;
    }
    var AX = 50, AY = 28, AW = 340;
    var LX = 640, LY = 28, LW = 340;
    var head = figPt(AX, AY, AW, 260, 44);
    var chest = figPt(AX, AY, AW, 260, 308);
    var medialP = figPt(AX, AY, AW, 228, 308);
    var lateralP = figPt(AX, AY, AW, 338, 308);
    var proxArm = figPt(AX, AY, AW, 388, 240);
    var distArm = figPt(AX, AY, AW, 76, 560);
    var proxLeg = figPt(AX, AY, AW, 328, 648);
    var distLeg = figPt(AX, AY, AW, 302, 1008);
    var latHead = figPt(LX, LY, LW, 363, 44);
    var latAnt = figPt(LX, LY, LW, 286, 288);
    var latPost = figPt(LX, LY, LW, 436, 288);
    s += '<rect width="1080" height="560" fill="#05080f"/>';
    s += F.anterior('da', AX, AY, AW);
    s += F.lateral('dl', LX, LY, LW);
    s += '<text x="220" y="548" text-anchor="middle" fill="#7f93ad" font-size="15">ANTERIOR · anatomical position</text>';
    s += '<text x="810" y="548" text-anchor="middle" fill="#7f93ad" font-size="15">LATERAL · left side</text>';
    s += '<path class="vas-midline" d="M' + head[0] + ' ' + (AY + 16) + ' L' + head[0] + ' ' + (AY + F.heightFor(AW) - 16) + '"/>';
    if (labels) {
      s += chip(head[0] - 100, head[1], 78, 'Right') + arrow(head[0] - 60, head[1], head[0] - 20, head[1]);
      s += chip(head[0] + 100, head[1], 70, 'Left') + arrow(head[0] + 64, head[1], head[0] + 20, head[1]);
      s += chip(chest[0], chest[1] - 40, 92, 'Midline');
      s += chip(medialP[0] - 78, medialP[1], 86, 'Medial') + arrow(medialP[0] - 34, medialP[1], medialP[0], medialP[1]);
      s += chip(lateralP[0] + 78, lateralP[1], 86, 'Lateral') + arrow(lateralP[0] + 34, lateralP[1], lateralP[0], lateralP[1]);
      s += chip(proxArm[0] + 70, proxArm[1] - 8, 120, 'Proximal') + arrow(proxArm[0] + 16, proxArm[1] + 18, proxArm[0], proxArm[1]);
      s += chip(distArm[0] - 70, distArm[1], 90, 'Distal') + arrow(distArm[0] - 24, distArm[1], distArm[0], distArm[1]);
      s += chip(proxLeg[0] + 78, proxLeg[1], 120, 'Proximal');
      s += chip(distLeg[0] - 78, distLeg[1], 90, 'Distal');
      s += chip(latHead[0] + 130, latHead[1] - 8, 110, 'Superior') + arrow(latHead[0] + 74, latHead[1] + 16, latHead[0] + 74, latHead[1] - 16);
      s += chip(latHead[0] + 130, latHead[1] + 150, 110, 'Inferior') + arrow(latHead[0] + 74, latHead[1] + 120, latHead[0] + 74, latHead[1] + 168);
      s += chip(latAnt[0] - 110, latAnt[1], 130, 'Anterior') + arrow(latAnt[0] - 44, latAnt[1], latAnt[0], latAnt[1]);
      s += '<text x="' + (latAnt[0] - 110) + '" y="' + (latAnt[1] + 28) + '" text-anchor="middle" fill="#9adff0" font-size="13">(Ventral)</text>';
      s += chip(latPost[0] + 110, latPost[1], 140, 'Posterior') + arrow(latPost[0] + 40, latPost[1], latPost[0], latPost[1]);
      s += '<text x="' + (latPost[0] + 110) + '" y="' + (latPost[1] + 28) + '" text-anchor="middle" fill="#9adff0" font-size="13">(Dorsal)</text>';
    }
    s += hotspot('right', head[0] - 20, head[1]);
    s += hotspot('left', head[0] + 20, head[1]);
    s += hotspot('midline', chest[0], chest[1]);
    s += hotspot('medial', medialP[0], medialP[1]);
    s += hotspot('lateral', lateralP[0], lateralP[1]);
    s += hotspot('proxArm', proxArm[0], proxArm[1]);
    s += hotspot('distArm', distArm[0], distArm[1]);
    s += hotspot('proxLeg', proxLeg[0], proxLeg[1]);
    s += hotspot('distLeg', distLeg[0], distLeg[1]);
    s += hotspot('superior', latHead[0] + 74, latHead[1] - 8);
    s += hotspot('inferior', latHead[0] + 74, latHead[1] + 150);
    s += hotspot('anterior', latAnt[0], latAnt[1]);
    s += hotspot('posterior', latPost[0], latPost[1]);
    s += '</svg>';
    return s;
  }

  function planesScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var mobile = window.innerWidth < 760;
    var W = mobile ? 300 : 360;
    var ox = mobile ? 70 : 270;
    var oy = 36;
    var h = F.heightFor(W);
    var cx = ox + W / 2;
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (mobile ? 440 : 900) + ' ' + Math.round(oy + h + 36) + '" role="img" aria-label="Body planes">';
    s += '<rect width="100%" height="100%" fill="#05080f"/>';
    s += F.anterior('pa', ox, oy, W);
    var transY = figPt(ox, oy, W, 260, 448)[1];
    var midTop = oy + 18;
    var midBot = oy + h - 18;
    s += '<ellipse cx="' + cx + '" cy="' + transY + '" rx="' + (W * 0.42) + '" ry="18" fill="rgba(92,225,255,0.16)" stroke="#5ce1ff" stroke-width="2"/>';
    s += '<rect x="' + (ox + 18) + '" y="' + (oy + 24) + '" width="' + (W - 36) + '" height="' + (h - 48) + '" fill="rgba(255,107,157,0.08)" stroke="#ff6b9d" stroke-width="2" rx="8"/>';
    s += '<path d="M' + cx + ' ' + midTop + ' L' + cx + ' ' + midBot + '" stroke="#ffd166" stroke-width="3" stroke-dasharray="8 6"/>';
    s += '<path d="M' + (cx - 70) + ' ' + (oy + 70) + ' L' + (cx + 70) + ' ' + (oy + 70) + ' L' + (cx + 54) + ' ' + (oy + 92) + ' L' + (cx - 54) + ' ' + (oy + 92) + ' Z" fill="rgba(255,209,102,0.18)" stroke="#ffd166"/>';
    if (labels) {
      s += chip(cx, 22, 170, 'Midsagittal');
      s += chip(mobile ? 70 : 120, oy + 120, 150, 'Sagittal');
      s += chip(mobile ? 360 : 760, oy + 120, 190, 'Frontal / Coronal');
      s += chip(mobile ? 330 : 740, transY, 230, 'Transverse / Horizontal');
    }
    s += hotspot('midsagittal', cx, oy + 110);
    s += hotspot('sagittal', cx - 36, oy + 180);
    s += hotspot('frontal', cx, oy + 150, 22);
    s += hotspot('transverse', cx, transY, 22);
    s += '</svg>';
    return s;
  }

  function cavitiesScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var mobile = window.innerWidth < 760;
    var W = mobile ? 280 : 340;
    var h = F.heightFor(W);
    var vbW = (state.sub === 'regions' || state.sub === 'quadrants') ? (mobile ? 440 : 900) : (mobile ? 440 : 900);
    var vbH = (state.sub === 'cavities' && mobile) ? Math.round(40 + h + 40 + h + 36) : Math.round(36 + h + 36);
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + vbW + ' ' + vbH + '" role="img" aria-label="Body cavities and abdominal maps">';
    s += '<rect width="100%" height="100%" fill="#05080f"/>';
    var ax, ay, lx, ly;
    if (state.sub === 'regions' || state.sub === 'quadrants') {
      ax = (vbW - W) / 2; ay = 28;
      s += F.anterior('ca', ax, ay, W);
    } else if (mobile) {
      ax = (vbW - W) / 2; ay = 20;
      lx = ax; ly = ay + h + 36;
      s += F.anterior('ca', ax, ay, W);
      s += F.lateral('cl', lx, ly, W);
    } else {
      ax = 70; ay = 28;
      lx = 500; ly = 28;
      s += F.anterior('ca', ax, ay, W);
      s += F.lateral('cl', lx, ly, W);
    }
    if (state.sub === 'cavities') {
      var cran = figPt(ax, ay, W, 260, 72);
      var thor = figPt(ax, ay, W, 260, 308);
      var abd = figPt(ax, ay, W, 260, 448);
      var pel = figPt(ax, ay, W, 260, 548);
      var spinA = figPt(lx, ly, W, 431, 228);
      var spinHead = figPt(lx, ly, W, 381, 98);
      s += '<ellipse cx="' + cran[0] + '" cy="' + cran[1] + '" rx="28" ry="34" fill="rgba(92,225,255,0.22)" stroke="#5ce1ff"/>';
      s += '<rect x="' + (thor[0] - 36) + '" y="' + (thor[1] - 34) + '" width="72" height="70" rx="14" fill="rgba(255,107,157,0.2)" stroke="#ff6b9d"/>';
      s += '<rect x="' + (abd[0] - 36) + '" y="' + (abd[1] - 28) + '" width="72" height="58" rx="12" fill="rgba(109,255,176,0.18)" stroke="#6dffb0"/>';
      s += '<rect x="' + (pel[0] - 28) + '" y="' + (pel[1] - 18) + '" width="56" height="40" rx="10" fill="rgba(180,140,255,0.2)" stroke="#c4a6ff"/>';
      s += '<ellipse cx="' + spinHead[0] + '" cy="' + spinHead[1] + '" rx="24" ry="30" fill="rgba(92,225,255,0.22)" stroke="#5ce1ff"/>';
      s += '<path d="M' + spinA[0] + ' ' + (spinA[1] - 70) + ' Q' + (spinA[0] + 8) + ' ' + spinA[1] + ' ' + spinA[0] + ' ' + (spinA[1] + 80) + '" fill="none" stroke="#ffd166" stroke-width="7" opacity="0.75"/>';
      if (labels) {
        s += chip(cran[0], cran[1] - 42, 120, 'Cranial');
        s += chip(thor[0] - 90, thor[1], 120, 'Thoracic');
        s += chip(abd[0] - 96, abd[1], 130, 'Abdominal');
        s += chip(pel[0] - 86, pel[1], 110, 'Pelvic');
        s += chip(spinA[0] + 70, spinA[1], 110, 'Spinal');
      }
      s += hotspot('cranial', cran[0], cran[1]);
      s += hotspot('spinal', spinA[0], spinA[1]);
      s += hotspot('thoracic', thor[0], thor[1]);
      s += hotspot('abdominal', abd[0], abd[1]);
      s += hotspot('pelvic', pel[0], pel[1]);
    } else if (state.sub === 'quadrants') {
      var ruq = figPt(ax, ay, W, 228, 448);
      var luq = figPt(ax, ay, W, 292, 448);
      var rlq = figPt(ax, ay, W, 228, 493);
      var llq = figPt(ax, ay, W, 292, 493);
      var midX = (ruq[0] + luq[0]) / 2;
      var midY = (ruq[1] + rlq[1]) / 2;
      s += '<line x1="' + midX + '" y1="' + (ruq[1] - 28) + '" x2="' + midX + '" y2="' + (rlq[1] + 28) + '" stroke="#5ce1ff" stroke-width="2"/>';
      s += '<line x1="' + (ruq[0] - 28) + '" y1="' + midY + '" x2="' + (luq[0] + 28) + '" y2="' + midY + '" stroke="#5ce1ff" stroke-width="2"/>';
      s += '<rect x="' + (ruq[0] - 26) + '" y="' + (ruq[1] - 22) + '" width="50" height="42" fill="rgba(255,107,157,0.16)" stroke="#ff6b9d"/>';
      s += '<rect x="' + (luq[0] - 24) + '" y="' + (luq[1] - 22) + '" width="50" height="42" fill="rgba(92,225,255,0.16)" stroke="#5ce1ff"/>';
      s += '<rect x="' + (rlq[0] - 26) + '" y="' + (rlq[1] - 20) + '" width="50" height="42" fill="rgba(255,209,102,0.16)" stroke="#ffd166"/>';
      s += '<rect x="' + (llq[0] - 24) + '" y="' + (llq[1] - 20) + '" width="50" height="42" fill="rgba(109,255,176,0.16)" stroke="#6dffb0"/>';
      if (labels) {
        s += chip(ruq[0], ruq[1] - 36, 70, 'RUQ');
        s += chip(luq[0], luq[1] - 36, 70, 'LUQ');
        s += chip(rlq[0], rlq[1] + 36, 70, 'RLQ');
        s += chip(llq[0], llq[1] + 36, 70, 'LLQ');
      }
      s += hotspot('ruq', ruq[0], ruq[1]);
      s += hotspot('luq', luq[0], luq[1]);
      s += hotspot('rlq', rlq[0], rlq[1]);
      s += hotspot('llq', llq[0], llq[1]);
    } else {
      var cellsImg = [
        ['rh', 220, 438, 'R hypochondriac'],
        ['epigastric', 260, 438, 'Epigastric'],
        ['lh', 300, 438, 'L hypochondriac'],
        ['rlumb', 220, 473, 'R lumbar'],
        ['umbilical', 260, 473, 'Umbilical'],
        ['llumb', 300, 473, 'L lumbar'],
        ['ril', 220, 508, 'R iliac'],
        ['hypogastric', 260, 508, 'Hypogastric'],
        ['lil', 300, 508, 'L iliac']
      ];
      var tl = figPt(ax, ay, W, 200, 420);
      var br = figPt(ax, ay, W, 320, 526);
      s += '<rect x="' + tl[0] + '" y="' + tl[1] + '" width="' + (br[0] - tl[0]) + '" height="' + (br[1] - tl[1]) + '" fill="none" stroke="#5ce1ff"/>';
      var x1 = figPt(ax, ay, W, 240, 420)[0];
      var x2 = figPt(ax, ay, W, 280, 420)[0];
      var y1 = figPt(ax, ay, W, 200, 456)[1];
      var y2 = figPt(ax, ay, W, 200, 491)[1];
      s += '<line x1="' + x1 + '" y1="' + tl[1] + '" x2="' + x1 + '" y2="' + br[1] + '" stroke="#5ce1ff"/>';
      s += '<line x1="' + x2 + '" y1="' + tl[1] + '" x2="' + x2 + '" y2="' + br[1] + '" stroke="#5ce1ff"/>';
      s += '<line x1="' + tl[0] + '" y1="' + y1 + '" x2="' + br[0] + '" y2="' + y1 + '" stroke="#5ce1ff"/>';
      s += '<line x1="' + tl[0] + '" y1="' + y2 + '" x2="' + br[0] + '" y2="' + y2 + '" stroke="#5ce1ff"/>';
      cellsImg.forEach(function (c) {
        var p = figPt(ax, ay, W, c[1], c[2]);
        if (labels) s += chip(p[0], p[1] - 22, Math.min(150, c[3].length * 7 + 16), c[3]);
        s += hotspot(c[0], p[0], p[1], 12);
      });
    }
    s += '</svg>';
    return s;
  }

  function landmarksScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var mobile = window.innerWidth < 760;
    var W = mobile ? 300 : 340;
    var h = F.heightFor(W);
    var ax = mobile ? 70 : 50;
    var ay = mobile ? 18 : 28;
    var px = mobile ? 70 : 640;
    var py = mobile ? (ay + h + 40) : 28;
    var vb = mobile ? ('0 0 440 ' + Math.round(py + h + 36)) : '0 0 1080 560';
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" role="img" aria-label="Head-to-toe clinical landmarks">';
    s += '<rect width="100%" height="100%" fill="#05080f"/>';
    s += F.anterior('la', ax, ay, W);
    s += F.posterior('lp', px, py, W);
    var marksImg = [
      ['aortic', ax, ay, 240, 286, -78], ['pulmonic', ax, ay, 280, 286, 78], ['erb', ax, ay, 276, 304, 86],
      ['tricuspid', ax, ay, 276, 330, 90], ['mitral', ax, ay, 306, 348, 96],
      ['lungA', ax, ay, 218, 298, -88], ['carotid', ax, ay, 240, 198, -80],
      ['brachial', ax, ay, 128, 378, -78], ['radial', ax, ay, 83, 503, -70],
      ['femoral', ax, ay, 228, 588, -86], ['dp', ax, ay, 228, 993, 0],
      ['perrla', ax, ay, 260, 124, 0], ['cn7', ax, ay, 260, 148, 0], ['trachea', ax, ay, 260, 196, 0],
      ['lungP', px, py, 227, 346, 0], ['pt', px, py, 227, 966, 0]
    ];
    marksImg.forEach(function (m) {
      var p = figPt(m[1], m[2], W, m[3], m[4]);
      s += hotspot(m[0], p[0], p[1], 12);
    });
    if (mobile) {
      s += '<text x="220" y="' + (ay + h + 22) + '" text-anchor="middle" fill="#7f93ad" font-size="16">ANTERIOR landmarks</text>';
      s += '<text x="220" y="' + (py + h + 22) + '" text-anchor="middle" fill="#7f93ad" font-size="16">POSTERIOR landmarks</text>';
    } else {
      s += '<text x="220" y="548" text-anchor="middle" fill="#7f93ad" font-size="15">ANTERIOR landmarks</text>';
      s += '<text x="810" y="548" text-anchor="middle" fill="#7f93ad" font-size="15">POSTERIOR landmarks</text>';
    }
    s += '</svg>';
    return s;
  }

  function sceneHtml() {
    if (state.view === 'planes') return planesScene();
    if (state.view === 'cavities') return cavitiesScene();
    if (state.view === 'landmarks') return landmarksScene();
    return directionalScene();
  }

  function quizPool() {
    if (state.view === 'planes') {
      return [
        { id: 'midsagittal', q: 'Tap the Midsagittal plane' },
        { id: 'sagittal', q: 'Tap a Sagittal plane (right/left division)' },
        { id: 'frontal', q: 'Tap the Frontal (Coronal) plane' },
        { id: 'transverse', q: 'Tap the Transverse (Horizontal) plane' }
      ];
    }
    if (state.view === 'cavities') {
      if (state.sub === 'quadrants') {
        return [
          { id: 'ruq', q: 'Tap the Right Upper Quadrant (RUQ)' },
          { id: 'luq', q: 'Tap the Left Upper Quadrant (LUQ)' },
          { id: 'rlq', q: 'Tap the Right Lower Quadrant (RLQ)' },
          { id: 'llq', q: 'Tap the Left Lower Quadrant (LLQ)' }
        ];
      }
      if (state.sub === 'regions') {
        return [
          { id: 'epigastric', q: 'Tap the Epigastric region' },
          { id: 'umbilical', q: 'Tap the Umbilical region' },
          { id: 'hypogastric', q: 'Tap the Hypogastric region' },
          { id: 'rh', q: 'Tap the Right Hypochondriac region' },
          { id: 'lil', q: 'Tap the Left Iliac region' }
        ];
      }
      return [
        { id: 'cranial', q: 'Tap the Cranial cavity' },
        { id: 'thoracic', q: 'Tap the Thoracic cavity' },
        { id: 'abdominal', q: 'Tap the Abdominal cavity' },
        { id: 'pelvic', q: 'Tap the Pelvic cavity' },
        { id: 'spinal', q: 'Tap the Spinal cavity' }
      ];
    }
    if (state.view === 'landmarks') {
      return [
        { id: 'mitral', q: 'Tap the Mitral / apical PMI site' },
        { id: 'aortic', q: 'Tap the Aortic auscultation area' },
        { id: 'radial', q: 'Tap the Radial pulse' },
        { id: 'carotid', q: 'Tap the Carotid pulse' },
        { id: 'lungP', q: 'Tap a Posterior lung base' },
        { id: 'perrla', q: 'Tap the Pupils / PERRLA landmark' },
        { id: 'dp', q: 'Tap the Dorsalis pedis pulse' }
      ];
    }
    return [
      { id: 'distArm', q: 'Tap Distal on the arm' },
      { id: 'proxArm', q: 'Tap Proximal on the arm' },
      { id: 'posterior', q: 'Tap Posterior (Dorsal)' },
      { id: 'anterior', q: 'Tap Anterior (Ventral)' },
      { id: 'medial', q: 'Tap Medial' },
      { id: 'lateral', q: 'Tap Lateral' },
      { id: 'superior', q: 'Tap Superior' },
      { id: 'inferior', q: 'Tap Inferior' },
      { id: 'midline', q: 'Tap Midline' },
      { id: 'right', q: 'Tap the patient\'s Right' }
    ];
  }

  function nextQuiz() {
    var pool = quizPool();
    var pick = pool[Math.floor(Math.random() * pool.length)];
    if (state.quiz && pool.length > 1) {
      var guard = 0;
      while (pick.id === state.quiz.id && guard < 8) {
        pick = pool[Math.floor(Math.random() * pool.length)];
        guard++;
      }
    }
    state.quiz = { id: pick.id, q: pick.q, answered: false, fb: null };
  }

  function canvas() { return $('vasDraw'); }
  function svgEl() { return $('vasSvg'); }

  function resizeCanvas() {
    var c = canvas(), stage = $('vasStage'), svg = svgEl();
    if (!c || !stage || !svg) return;
    var r = svg.getBoundingClientRect();
    var dpr = Math.max(1, window.devicePixelRatio || 1);
    c.style.width = r.width + 'px';
    c.style.height = r.height + 'px';
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  function redraw() {
    var c = canvas();
    if (!c) return;
    var ctx = c.getContext('2d');
    var dpr = Math.max(1, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    state.strokes.forEach(function (st) { paintStroke(ctx, st); });
    if (state.drawing) paintStroke(ctx, state.drawing);
  }

  function paintStroke(ctx, st) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = st.color;
    ctx.fillStyle = st.color;
    if (st.type === 'highlighter') {
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = st.size * 3.2;
    } else {
      ctx.globalAlpha = 1;
      ctx.lineWidth = st.size;
    }
    if (st.type === 'text') {
      ctx.font = '700 ' + Math.max(16, st.size * 4) + 'px system-ui,sans-serif';
      ctx.fillText(st.text, st.x, st.y);
      ctx.restore();
      return;
    }
    if (st.type === 'arrow' && st.points.length >= 2) {
      var a = st.points[0], b = st.points[st.points.length - 1];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      var ang = Math.atan2(b.y - a.y, b.x - a.x);
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - 14 * Math.cos(ang - 0.4), b.y - 14 * Math.sin(ang - 0.4));
      ctx.lineTo(b.x - 14 * Math.cos(ang + 0.4), b.y - 14 * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }
    if (!st.points.length) { ctx.restore(); return; }
    ctx.beginPath();
    ctx.moveTo(st.points[0].x, st.points[0].y);
    for (var i = 1; i < st.points.length; i++) ctx.lineTo(st.points[i].x, st.points[i].y);
    ctx.stroke();
    ctx.restore();
  }

  function pt(ev) {
    var c = canvas();
    var r = c.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }

  function eraseAt(p) {
    var keep = [];
    state.strokes.forEach(function (st) {
      var hit = false;
      if (st.type === 'text') {
        hit = Math.hypot(st.x - p.x, st.y - p.y) < 28;
      } else {
        (st.points || []).forEach(function (q) {
          if (Math.hypot(q.x - p.x, q.y - p.y) < 16 + st.size) hit = true;
        });
      }
      if (!hit) keep.push(st);
    });
    if (keep.length !== state.strokes.length) {
      state.strokes = keep;
      state.redo = [];
      persistSheet();
      redraw();
    }
  }

  function persistSheet() {
    storeSet(sheetKey(), JSON.stringify(state.strokes));
  }
  function loadSheet() {
    var raw = storeGet(sheetKey());
    state.strokes = [];
    state.redo = [];
    if (raw) {
      try { state.strokes = JSON.parse(raw) || []; } catch (e) { state.strokes = []; }
    }
  }

  function bindCanvas() {
    var c = canvas();
    if (!c) return;
    c.className = 'vas-draw' + (state.interact === 'annotate' ? '' : ' ' + state.interact);
    c.onpointerdown = function (ev) {
      if (state.interact !== 'annotate') return;
      ev.preventDefault();
      c.setPointerCapture(ev.pointerId);
      var p = pt(ev);
      if (state.tool === 'eraser') { eraseAt(p); state.drawing = { type: 'eraser' }; return; }
      if (state.tool === 'text') { openText(p, ev); return; }
      state.drawing = { type: state.tool, color: state.color, size: state.size, points: [p] };
      redraw();
    };
    c.onpointermove = function (ev) {
      if (!state.drawing || state.interact !== 'annotate') return;
      var p = pt(ev);
      if (state.tool === 'eraser') { eraseAt(p); return; }
      if (state.tool === 'arrow') {
        state.drawing.points = [state.drawing.points[0], p];
      } else {
        state.drawing.points.push(p);
      }
      redraw();
    };
    c.onpointerup = c.onpointercancel = function () {
      if (!state.drawing) return;
      if (state.drawing.type !== 'eraser' && state.drawing.points && state.drawing.points.length) {
        state.strokes.push(state.drawing);
        state.redo = [];
        persistSheet();
      }
      state.drawing = null;
      redraw();
    };
  }

  function openText(p, ev) {
    var stage = $('vasStage');
    var old = stage.querySelector('.vas-text-pop');
    if (old) old.remove();
    var pop = el('div', 'vas-text-pop');
    pop.style.left = Math.max(8, p.x) + 'px';
    pop.style.top = Math.max(8, p.y) + 'px';
    var inp = document.createElement('input');
    inp.type = 'text';
    inp.placeholder = 'Label';
    inp.setAttribute('aria-label', 'Annotation text');
    var ok = btn('Add', 'primary', function () {
      var t = inp.value.trim();
      if (t) {
        state.strokes.push({ type: 'text', color: state.color, size: state.size, text: t, x: p.x, y: p.y });
        state.redo = [];
        persistSheet();
        redraw();
      }
      pop.remove();
    });
    pop.appendChild(inp);
    pop.appendChild(ok);
    stage.appendChild(pop);
    inp.focus();
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok.click(); });
  }

  function bindHots() {
    var nodes = document.querySelectorAll('#vasSvg .vas-hot');
    for (var i = 0; i < nodes.length; i++) {
      (function (g) {
        function go(ev) {
          if (ev) ev.preventDefault();
          onHot(g.getAttribute('data-hot'), g);
        }
        g.addEventListener('click', go);
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') go(e);
        });
      })(nodes[i]);
    }
    applyHotState();
  }

  function applyHotState() {
    var nodes = document.querySelectorAll('#vasSvg .vas-hot');
    for (var i = 0; i < nodes.length; i++) {
      var id = nodes[i].getAttribute('data-hot');
      var cls = 'vas-hot';
      if (state.revealed[id]) cls += ' revealed';
      if (state.quiz && state.quiz.answered) {
        if (id === state.quiz.id) cls += ' ok';
        if (state.quiz.picked === id && id !== state.quiz.id) cls += ' bad';
      }
      nodes[i].setAttribute('class', cls);
    }
  }

  function onHot(id, g) {
    if (state.interact === 'quiz') {
      if (!state.quiz || state.quiz.answered) return;
      state.quiz.answered = true;
      state.quiz.picked = id;
      var ok = id === state.quiz.id;
      state.score.total += 1;
      if (ok) {
        state.score.correct += 1;
        state.score.streak += 1;
        if (state.score.streak > state.score.best) state.score.best = state.score.streak;
      } else state.score.streak = 0;
      saveScore();
      state.quiz.fb = ok ? 'Correct!' : ('Not quite. That was ' + (TERMS[id] ? TERMS[id].t : id) + '.');
      applyHotState();
      drawPanel();
      return;
    }
    state.revealed[id] = true;
    applyHotState();
    showTerm(id);
  }

  function showTerm(id) {
    var t = TERMS[id];
    var panel = $('vasPanel');
    if (!panel || !t) return;
    panel.innerHTML = '';
    panel.appendChild(el('h3', '', t.t));
    panel.appendChild(el('p', '', t.m));
    var ex = el('div', 'vas-example', 'LVN clinical example: ' + t.c);
    panel.appendChild(ex);
  }

  function drawPanel() {
    var panel = $('vasPanel');
    if (!panel) return;
    panel.innerHTML = '';
    if (state.interact === 'quiz') {
      var sc = el('div', 'vas-score');
      var pct = state.score.total ? Math.round(100 * state.score.correct / state.score.total) : 0;
      sc.appendChild(el('span', '', 'Score: ' + state.score.correct + '/' + state.score.total + ' (' + pct + '%)'));
      sc.appendChild(el('span', '', 'Streak: ' + state.score.streak));
      sc.appendChild(el('span', '', 'Best: ' + state.score.best));
      panel.appendChild(sc);
      if (!state.quiz) nextQuiz();
      panel.appendChild(el('h3', '', state.quiz.q));
      panel.appendChild(el('p', 'vas-kicker', 'Tap the matching pin or arrow on the diagram.'));
      if (state.quiz.answered) {
        var fb = el('div', 'vas-feedback ' + (state.quiz.picked === state.quiz.id ? 'ok' : 'bad'), state.quiz.fb);
        fb.id = 'vasQuizFb';
        panel.appendChild(fb);
        var t = TERMS[state.quiz.id];
        if (t) {
          panel.appendChild(el('p', '', t.m));
          panel.appendChild(el('div', 'vas-example', 'LVN clinical example: ' + t.c));
        }
        panel.appendChild(btn('Next question', 'primary', function () { nextQuiz(); renderScene(); drawPanel(); }, { id: 'vasQuizNext' }));
      }
      return;
    }
    if (state.interact === 'study') {
      panel.appendChild(el('h3', '', 'Study mode: tap to reveal'));
      panel.appendChild(el('p', '', 'Labels are hidden. Tap any pin or arrow to reveal the term, plain-English meaning, and an LVN clinical example.'));
      return;
    }
    panel.appendChild(el('h3', '', viewTitle()));
    panel.appendChild(el('p', '', viewBlurb()));
    panel.appendChild(el('p', 'vas-kicker', 'Use the studio tools to annotate, then Save or Export PNG. Switch to Study or Quiz when you are ready to self-test.'));
    drawVoice(panel);
  }

  function viewTitle() {
    if (state.view === 'planes') return 'Body Planes';
    if (state.view === 'cavities') return 'Body Cavities & Abdominal Maps';
    if (state.view === 'landmarks') return 'Head-to-Toe Clinical Landmarks';
    return 'Directional Terms & Anatomical Position';
  }
  function viewBlurb() {
    if (state.view === 'planes') return 'Sagittal and midsagittal planes divide right from left. The frontal (coronal) plane divides front from back. The transverse plane divides superior from inferior.';
    if (state.view === 'cavities') return 'Dorsal cavities protect the brain and spinal cord. Ventral cavities hold thoracic, abdominal, and pelvic organs. Quadrants and 9 regions map abdominal findings for head-to-toe charting.';
    if (state.view === 'landmarks') return 'High-yield LVN sites: heart auscultation points, lung fields, pulse points, and cranial/neuro landmarks used in a head-to-toe assessment.';
    return 'Anatomical position: standing, facing forward, palms forward. Right and left are the patient\'s sides. Proximal is closer to the trunk; distal is farther away.';
  }

  function drawVoice(panel) {
    var box = el('div', 'vas-voice');
    var status = el('span', 'vas-status', '');
    status.id = 'vasVoiceStatus';
    var recBtn = btn(state.rec ? 'Stop recording' : 'Record voice note', state.rec ? 'rec' : '', function () { toggleRecord(status); }, { id: 'vasMic' });
    var playBtn = btn('Play note', '', function () { playNote(status); }, { id: 'vasPlay' });
    box.appendChild(recBtn);
    box.appendChild(playBtn);
    box.appendChild(status);
    panel.appendChild(el('h3', '', 'Voice study note'));
    panel.appendChild(box);
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      status.textContent = 'Voice notes need a browser with microphone recording. You can still type labels on the diagram.';
    }
  }

  function audioKey() { return 'lvn_studio_audio_' + state.view; }
  function toggleRecord(status) {
    if (state.rec) {
      try { state.rec.stop(); } catch (e) { /* ignore */ }
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      status.textContent = 'Recording is not available in this browser. Type a text label instead.';
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      state.chunks = [];
      var rec = new MediaRecorder(stream);
      state.rec = rec;
      rec.ondataavailable = function (e) { if (e.data && e.data.size) state.chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        state.rec = null;
        var blob = new Blob(state.chunks, { type: rec.mimeType || 'audio/webm' });
        var reader = new FileReader();
        reader.onload = function () {
          storeSet(audioKey(), reader.result);
          if (state.voiceUrl) URL.revokeObjectURL(state.voiceUrl);
          state.voiceUrl = URL.createObjectURL(blob);
          status.textContent = 'Voice note saved for this diagram.';
          drawPanel();
        };
        reader.readAsDataURL(blob);
      };
      rec.start();
      status.textContent = 'Recording... tap Stop when finished.';
      drawPanel();
    }).catch(function () {
      status.textContent = 'Microphone permission was denied or unavailable. You can still study with labels and text notes.';
    });
  }
  function playNote(status) {
    var raw = storeGet(audioKey());
    if (!raw && !state.voiceUrl) {
      status.textContent = 'No voice note saved for this diagram yet.';
      return;
    }
    var audio = new Audio(state.voiceUrl || raw);
    audio.play().catch(function () { status.textContent = 'Could not play the saved note.'; });
  }

  function exportPng() {
    var svg = svgEl(), c = canvas();
    if (!svg || !c) return;
    var xml = new XMLSerializer().serializeToString(svg);
    var blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var img = new Image();
    img.onload = function () {
      var out = document.createElement('canvas');
      var r = svg.getBoundingClientRect();
      var dpr = 2;
      out.width = Math.round(r.width * dpr);
      out.height = Math.round(r.height * dpr);
      var ctx = out.getContext('2d');
      ctx.fillStyle = '#05080f';
      ctx.fillRect(0, 0, out.width, out.height);
      ctx.drawImage(img, 0, 0, out.width, out.height);
      ctx.drawImage(c, 0, 0, out.width, out.height);
      URL.revokeObjectURL(url);
      var a = document.createElement('a');
      a.download = 'lvn-anatomy-' + state.view + '.png';
      a.href = out.toDataURL('image/png');
      a.click();
    };
    img.onerror = function () { URL.revokeObjectURL(url); };
    img.src = url;
  }

  function renderChrome(root) {
    root.innerHTML = '';
    var wrap = el('div', 'vas');
    wrap.id = 'vasRoot';
    var head = el('div', 'vas-head');
    var titles = el('div');
    titles.appendChild(el('h2', '', 'Visual Anatomy Studio'));
    titles.appendChild(el('p', '', 'Studio canvas for directional terms, planes, cavities, and clinical landmarks.'));
    head.appendChild(titles);
    wrap.appendChild(head);

    var views = el('div', 'vas-views');
    [['directional', 'Directional Terms'], ['planes', 'Body Planes'], ['cavities', 'Cavities & Abdomen'], ['landmarks', 'Clinical Landmarks']].forEach(function (v) {
      views.appendChild(btn(v[1], state.view === v[0] ? 'on' : '', function () {
        persistSheet();
        state.view = v[0];
        state.revealed = {};
        state.quiz = null;
        loadSheet();
        renderChrome(root);
      }, { 'data-vas-view': v[0] }));
    });
    wrap.appendChild(views);

    if (state.view === 'cavities') {
      var sub = el('div', 'vas-sub');
      [['cavities', 'Cavities'], ['quadrants', '4 Quadrants'], ['regions', '9 Regions']].forEach(function (v) {
        sub.appendChild(btn(v[1], state.sub === v[0] ? 'on' : '', function () {
          persistSheet();
          state.sub = v[0];
          state.quiz = null;
          loadSheet();
          renderChrome(root);
        }, { 'data-vas-sub': v[0] }));
      });
      wrap.appendChild(sub);
    }

    var modes = el('div', 'vas-modes');
    [['annotate', 'Annotate'], ['study', 'Study: Tap to Reveal'], ['quiz', 'Diagram Quiz']].forEach(function (v) {
      modes.appendChild(btn(v[1], state.interact === v[0] ? 'on' : '', function () {
        state.interact = v[0];
        if (v[0] === 'study') state.labels = false;
        if (v[0] === 'annotate') state.labels = true;
        if (v[0] === 'quiz') { state.labels = false; nextQuiz(); }
        renderChrome(root);
      }, { 'data-vas-mode': v[0] }));
    });
    modes.appendChild(btn(state.labels ? 'Hide labels' : 'Show labels', state.labels ? 'on' : '', function () {
      state.labels = !state.labels;
      renderChrome(root);
    }, { id: 'vasToggleLabels' }));
    wrap.appendChild(modes);

    var tb = el('div', 'vas-toolbar');
    tb.appendChild(el('span', 'vas-label', 'Studio tools'));
    var tools = el('div', 'vas-tools');
    [['pen', 'Pen'], ['highlighter', 'Highlighter'], ['arrow', 'Arrow'], ['text', 'Text'], ['eraser', 'Eraser']].forEach(function (t) {
      tools.appendChild(btn(t[1], state.tool === t[0] ? 'on' : '', function () {
        state.tool = t[0];
        state.interact = 'annotate';
        renderChrome(root);
      }, { 'data-vas-tool': t[0] }));
    });
    tb.appendChild(tools);
    var colors = el('div', 'vas-colors');
    COLORS.forEach(function (c) {
      var b = btn('', 'vas-swatch' + (state.color === c.hex ? ' on' : ''), function () {
        state.color = c.hex;
        renderChrome(root);
      }, { 'data-vas-color': c.id, 'aria-label': c.id, title: c.id });
      b.style.background = c.hex;
      colors.appendChild(b);
    });
    tb.appendChild(colors);
    var size = el('label', 'vas-size');
    size.appendChild(document.createTextNode('Brush size'));
    var rng = document.createElement('input');
    rng.type = 'range'; rng.min = '2'; rng.max = '18'; rng.value = String(state.size);
    rng.id = 'vasSize';
    rng.addEventListener('input', function () { state.size = +rng.value; });
    size.appendChild(rng);
    tb.appendChild(size);
    var actions = el('div', 'vas-actions');
    actions.appendChild(btn('Undo', '', function () {
      if (!state.strokes.length) return;
      state.redo.push(state.strokes.pop());
      persistSheet();
      redraw();
    }, { id: 'vasUndo' }));
    actions.appendChild(btn('Redo', '', function () {
      if (!state.redo.length) return;
      state.strokes.push(state.redo.pop());
      persistSheet();
      redraw();
    }, { id: 'vasRedo' }));
    actions.appendChild(btn('Clear', '', function () {
      state.redo = state.strokes.slice();
      state.strokes = [];
      persistSheet();
      redraw();
    }, { id: 'vasClear' }));
    actions.appendChild(btn('Save sheet', 'primary', function () {
      persistSheet();
      var p = $('vasPanel');
      if (p) p.appendChild(el('p', 'vas-kicker', 'Annotated sheet saved on this device.'));
    }, { id: 'vasSave' }));
    actions.appendChild(btn('Load sheet', '', function () { loadSheet(); redraw(); }, { id: 'vasLoad' }));
    actions.appendChild(btn('New sheet', '', function () {
      state.strokes = [];
      state.redo = [];
      persistSheet();
      redraw();
    }, { id: 'vasNew' }));
    actions.appendChild(btn('Export PNG', '', exportPng, { id: 'vasExport' }));
    actions.appendChild(btn('Zoom +', '', function () { setZoom(state.zoom + 0.15); }, { id: 'vasZoomIn' }));
    actions.appendChild(btn('Zoom −', '', function () { setZoom(state.zoom - 0.15); }, { id: 'vasZoomOut' }));
    actions.appendChild(btn('Reset zoom', '', function () { setZoom(1); }, { id: 'vasZoomReset' }));
    actions.appendChild(btn('Voice note', '', function () {
      state.interact = 'annotate';
      renderChrome(root);
      var mic = $('vasMic');
      if (mic) mic.focus();
    }, { id: 'vasVoiceJump' }));
    tb.appendChild(actions);
    wrap.appendChild(tb);

    var stageWrap = el('div', 'vas-stage-wrap');
    stageWrap.id = 'vasStageWrap';
    var stage = el('div', 'vas-stage');
    stage.id = 'vasStage';
    stageWrap.appendChild(stage);
    wrap.appendChild(stageWrap);

    var panel = el('div', 'vas-panel');
    panel.id = 'vasPanel';
    wrap.appendChild(panel);
    root.appendChild(wrap);
    renderScene();
    drawPanel();
  }

  function setZoom(z) {
    state.zoom = Math.max(0.7, Math.min(2.2, z));
    var stage = $('vasStage');
    if (stage) stage.style.transform = 'scale(' + state.zoom + ')';
    setTimeout(resizeCanvas, 30);
  }

  function renderScene() {
    var stage = $('vasStage');
    if (!stage) return;
    stage.innerHTML = sceneHtml();
    var c = document.createElement('canvas');
    c.id = 'vasDraw';
    c.className = 'vas-draw';
    stage.appendChild(c);
    stage.style.transform = 'scale(' + state.zoom + ')';
    bindCanvas();
    bindHots();
    requestAnimationFrame(resizeCanvas);
  }

  function mount(root) {
    if (!root) return;
    loadScore();
    loadSheet();
    state.mounted = true;
    renderChrome(root);
    window.removeEventListener('resize', onStudioResize);
    window.addEventListener('resize', onStudioResize);
  }
  function onStudioResize() {
    if (!state.mounted) return;
    renderScene();
  }
  function unmount() {
    persistSheet();
    state.mounted = false;
    window.removeEventListener('resize', onStudioResize);
    if (state.rec) {
      try { state.rec.stop(); } catch (e) { /* ignore */ }
    }
  }

  global.LVNStudio = {
    mount: mount,
    unmount: unmount,
    state: state,
    exportPng: exportPng,
    redraw: redraw
  };
})(window);
