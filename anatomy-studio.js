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

  function directionalScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var mobile = window.innerWidth < 760;
    var vb = mobile ? '0 0 520 1680' : '0 0 1100 860';
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" role="img" aria-label="Directional terms and anatomical position">';
    if (mobile) {
      s += '<rect width="520" height="1680" fill="#05080f"/>';
      s += '<g transform="translate(60,10)">' + F.anterior('da') + '</g>';
      s += '<g transform="translate(120,850)">' + F.lateral('dl') + '</g>';
      s += '<text x="260" y="830" text-anchor="middle" fill="#7f93ad" font-size="18">ANTERIOR · anatomical position</text>';
      s += '<text x="260" y="1660" text-anchor="middle" fill="#7f93ad" font-size="18">LATERAL · left side</text>';
      s += '<path class="vas-midline" d="M260 50 L260 800"/>';
      if (labels) {
        s += chip(120, 70, 78, 'Right') + arrow(160, 70, 200, 70);
        s += chip(400, 70, 70, 'Left') + arrow(360, 70, 320, 70);
        s += chip(260, 160, 92, 'Midline');
        s += chip(150, 250, 86, 'Medial') + arrow(196, 250, 236, 250);
        s += chip(370, 250, 86, 'Lateral') + arrow(324, 250, 286, 250);
        s += chip(430, 210, 140, 'Proximal') + arrow(390, 250, 390, 200);
        s += chip(70, 470, 110, 'Distal') + arrow(120, 430, 168, 490);
        s += chip(430, 560, 140, 'Proximal') + arrow(390, 600, 390, 540);
        s += chip(70, 770, 110, 'Distal') + arrow(120, 730, 230, 790);
        s += chip(430, 920, 110, 'Superior') + arrow(380, 970, 380, 900);
        s += chip(430, 1080, 110, 'Inferior') + arrow(380, 1010, 380, 1100);
        s += chip(70, 1120, 150, 'Anterior') + arrow(150, 1120, 250, 1120);
        s += chip(430, 1140, 160, 'Posterior') + arrow(350, 1140, 310, 1140);
      }
      s += hotspot('right', 200, 70);
      s += hotspot('left', 320, 70);
      s += hotspot('midline', 260, 200);
      s += hotspot('medial', 236, 250);
      s += hotspot('lateral', 286, 250);
      s += hotspot('proxArm', 390, 210);
      s += hotspot('distArm', 168, 490);
      s += hotspot('proxLeg', 390, 540);
      s += hotspot('distLeg', 230, 790);
      s += hotspot('superior', 380, 910);
      s += hotspot('inferior', 380, 1090);
      s += hotspot('anterior', 250, 1120);
      s += hotspot('posterior', 310, 1140);
      s += '</svg>';
      return s;
    }
    s += '<rect width="1100" height="860" fill="#05080f"/>';
    s += '<g transform="translate(70,20)">' + F.anterior('da') + '</g>';
    s += '<g transform="translate(620,20)">' + F.lateral('dl') + '</g>';
    s += '<text x="270" y="848" text-anchor="middle" fill="#7f93ad" font-size="16">ANTERIOR · anatomical position</text>';
    s += '<text x="760" y="848" text-anchor="middle" fill="#7f93ad" font-size="16">LATERAL · left side</text>';
    s += '<path class="vas-midline" d="M270 70 L270 790"/>';
    if (labels) {
      s += chip(150, 78, 78, 'Right') + arrow(188, 78, 214, 78);
      s += chip(390, 78, 70, 'Left') + arrow(352, 78, 326, 78);
      s += chip(270, 168, 92, 'Midline');
      s += chip(168, 250, 86, 'Medial') + arrow(210, 250, 248, 250);
      s += chip(372, 250, 86, 'Lateral') + arrow(328, 250, 292, 250);
      s += chip(455, 210, 140, 'Proximal') + arrow(400, 250, 400, 200);
      s += chip(78, 500, 110, 'Distal') + arrow(120, 470, 176, 500);
      s += chip(455, 560, 140, 'Proximal') + arrow(400, 600, 400, 540);
      s += chip(78, 770, 110, 'Distal') + arrow(130, 740, 230, 790);
      s += chip(980, 90, 110, 'Superior') + arrow(930, 140, 930, 70);
      s += chip(980, 250, 110, 'Inferior') + arrow(930, 180, 930, 270);
      s += chip(560, 300, 168, 'Anterior') + arrow(640, 300, 748, 300);
      s += '<text x="560" y="328" text-anchor="middle" fill="#9adff0" font-size="13">(Ventral)</text>';
      s += chip(980, 320, 176, 'Posterior') + arrow(900, 320, 838, 320);
      s += '<text x="980" y="348" text-anchor="middle" fill="#9adff0" font-size="13">(Dorsal)</text>';
    }
    s += hotspot('right', 214, 78);
    s += hotspot('left', 326, 78);
    s += hotspot('midline', 270, 200);
    s += hotspot('medial', 248, 250);
    s += hotspot('lateral', 292, 250);
    s += hotspot('proxArm', 400, 210);
    s += hotspot('distArm', 176, 500);
    s += hotspot('proxLeg', 400, 540);
    s += hotspot('distLeg', 230, 790);
    s += hotspot('superior', 930, 80);
    s += hotspot('inferior', 930, 250);
    s += hotspot('anterior', 748, 300);
    s += hotspot('posterior', 838, 320);
    s += '</svg>';
    return s;
  }

  function planesScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 860" role="img" aria-label="Body planes">';
    s += '<rect width="900" height="860" fill="#05080f"/>';
    s += '<g transform="translate(250,20)">' + F.anterior('pa') + '</g>';
    s += '<ellipse cx="450" cy="430" rx="150" ry="28" fill="rgba(92,225,255,0.16)" stroke="#5ce1ff" stroke-width="2"/>';
    s += '<rect x="300" y="70" width="300" height="720" fill="rgba(255,107,157,0.08)" stroke="#ff6b9d" stroke-width="2" rx="8"/>';
    s += '<path d="M450 60 L450 800" stroke="#ffd166" stroke-width="3" stroke-dasharray="8 6"/>';
    s += '<path d="M318 120 L582 120 L560 150 L340 150 Z" fill="rgba(255,209,102,0.18)" stroke="#ffd166"/>';
    if (labels) {
      s += chip(450, 48, 170, 'Midsagittal');
      s += chip(160, 200, 150, 'Sagittal');
      s += chip(740, 200, 190, 'Frontal / Coronal');
      s += chip(740, 430, 230, 'Transverse / Horizontal');
    }
    s += hotspot('midsagittal', 450, 180);
    s += hotspot('sagittal', 390, 300);
    s += hotspot('frontal', 450, 260, 22);
    s += hotspot('transverse', 450, 430, 22);
    s += '</svg>';
    return s;
  }

  function cavitiesScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 860" role="img" aria-label="Body cavities and abdominal maps">';
    s += '<rect width="900" height="860" fill="#05080f"/>';
    if (state.sub === 'regions' || state.sub === 'quadrants') {
      s += '<g transform="translate(250,20)">' + F.anterior('ca') + '</g>';
    } else {
      s += '<g transform="translate(80,20)">' + F.anterior('ca') + '</g>';
      s += '<g transform="translate(500,20)">' + F.lateral('cl') + '</g>';
    }
    if (state.sub === 'cavities') {
      s += '<ellipse cx="280" cy="100" rx="34" ry="40" fill="rgba(92,225,255,0.22)" stroke="#5ce1ff"/>';
      s += '<rect x="268" y="150" width="24" height="250" rx="10" fill="rgba(255,209,102,0.2)" stroke="#ffd166"/>';
      s += '<rect x="236" y="210" width="88" height="90" rx="16" fill="rgba(255,107,157,0.2)" stroke="#ff6b9d"/>';
      s += '<rect x="236" y="310" width="88" height="80" rx="14" fill="rgba(109,255,176,0.18)" stroke="#6dffb0"/>';
      s += '<rect x="246" y="392" width="68" height="50" rx="12" fill="rgba(180,140,255,0.2)" stroke="#c4a6ff"/>';
      s += '<ellipse cx="676" cy="100" rx="30" ry="36" fill="rgba(92,225,255,0.22)" stroke="#5ce1ff"/>';
      s += '<path d="M700 150 Q710 280 704 400" fill="none" stroke="#ffd166" stroke-width="8" opacity="0.7"/>';
      if (labels) {
        s += chip(280, 48, 140, 'Cranial');
        s += chip(160, 250, 150, 'Spinal');
        s += chip(280, 200, 140, 'Thoracic');
        s += chip(280, 350, 160, 'Abdominal');
        s += chip(280, 430, 130, 'Pelvic');
      }
      s += hotspot('cranial', 280, 100);
      s += hotspot('spinal', 676, 250);
      s += hotspot('thoracic', 280, 250);
      s += hotspot('abdominal', 280, 348);
      s += hotspot('pelvic', 280, 416);
    } else if (state.sub === 'quadrants') {
      s += '<line x1="450" y1="330" x2="450" y2="470" stroke="#5ce1ff" stroke-width="2"/>';
      s += '<line x1="370" y1="400" x2="530" y2="400" stroke="#5ce1ff" stroke-width="2"/>';
      s += '<rect x="372" y="332" width="76" height="66" fill="rgba(255,107,157,0.16)" stroke="#ff6b9d"/>';
      s += '<rect x="452" y="332" width="76" height="66" fill="rgba(92,225,255,0.16)" stroke="#5ce1ff"/>';
      s += '<rect x="372" y="402" width="76" height="66" fill="rgba(255,209,102,0.16)" stroke="#ffd166"/>';
      s += '<rect x="452" y="402" width="76" height="66" fill="rgba(109,255,176,0.16)" stroke="#6dffb0"/>';
      if (labels) {
        s += chip(410, 318, 70, 'RUQ');
        s += chip(490, 318, 70, 'LUQ');
        s += chip(410, 486, 70, 'RLQ');
        s += chip(490, 486, 70, 'LLQ');
      }
      s += hotspot('ruq', 410, 364);
      s += hotspot('luq', 490, 364);
      s += hotspot('rlq', 410, 434);
      s += hotspot('llq', 490, 434);
    } else {
      var cells = [
        ['rh', 392, 348, 'R hypochondriac'],
        ['epigastric', 450, 348, 'Epigastric'],
        ['lh', 508, 348, 'L hypochondriac'],
        ['rlumb', 392, 400, 'R lumbar'],
        ['umbilical', 450, 400, 'Umbilical'],
        ['llumb', 508, 400, 'L lumbar'],
        ['ril', 392, 452, 'R iliac'],
        ['hypogastric', 450, 452, 'Hypogastric'],
        ['lil', 508, 452, 'L iliac']
      ];
      s += '<rect x="364" y="324" width="172" height="156" fill="none" stroke="#5ce1ff"/>';
      s += '<line x1="421" y1="324" x2="421" y2="480" stroke="#5ce1ff"/>';
      s += '<line x1="479" y1="324" x2="479" y2="480" stroke="#5ce1ff"/>';
      s += '<line x1="364" y1="376" x2="536" y2="376" stroke="#5ce1ff"/>';
      s += '<line x1="364" y1="428" x2="536" y2="428" stroke="#5ce1ff"/>';
      cells.forEach(function (c) {
        if (labels) s += chip(c[1], c[2] - 28, Math.min(150, c[3].length * 8 + 16), c[3]);
        s += hotspot(c[0], c[1], c[2], 14);
      });
    }
    s += '</svg>';
    return s;
  }

  function landmarksScene() {
    var F = global.LVNAnatomyFigures;
    var labels = state.labels && state.interact !== 'quiz';
    var mobile = window.innerWidth < 760;
    var s = '<svg class="vas-fig" id="vasSvg" xmlns="http://www.w3.org/2000/svg" viewBox="' + (mobile ? '0 0 520 1680' : '0 0 1100 860') + '" role="img" aria-label="Head-to-toe clinical landmarks">';
    if (mobile) {
      s += '<rect width="520" height="1680" fill="#05080f"/>';
      s += '<g transform="translate(60,10)">' + F.anterior('la') + '</g>';
      s += '<g transform="translate(60,850)">' + F.posterior('lp') + '</g>';
    } else {
      s += '<rect width="1100" height="860" fill="#05080f"/>';
      s += '<g transform="translate(70,20)">' + F.anterior('la') + '</g>';
      s += '<g transform="translate(620,20)">' + F.posterior('lp') + '</g>';
    }
    var marks = [
      ['aortic', 256, 236], ['pulmonic', 284, 236], ['erb', 280, 256],
      ['tricuspid', 276, 286], ['mitral', 302, 308],
      ['lungA', 300, 250], ['carotid', 286, 168],
      ['brachial', 188, 318], ['radial', 188, 456],
      ['femoral', 246, 430], ['dp', 248, 760],
      ['perrla', 270, 104], ['cn7', 270, 130], ['trachea', 270, 168],
      ['lungP', 820, 300], ['pt', 790, 760]
    ];
    if (mobile) {
      marks = marks.map(function (m) {
        if (m[1] > 500) return [m[0], m[1] - 560, m[2] + 830];
        return [m[0], m[1] - 10, m[2] - 10];
      });
    }
    marks.forEach(function (m) {
      if (labels && TERMS[m[0]]) s += chip(m[1], m[2] - 22, Math.min(170, TERMS[m[0]].t.length * 7 + 18), TERMS[m[0]].t);
      s += hotspot(m[0], m[1], m[2], 13);
    });
    if (mobile) {
      s += '<text x="260" y="830" text-anchor="middle" fill="#7f93ad" font-size="18">ANTERIOR landmarks</text>';
      s += '<text x="260" y="1660" text-anchor="middle" fill="#7f93ad" font-size="18">POSTERIOR landmarks</text>';
    } else {
      s += '<text x="270" y="848" text-anchor="middle" fill="#7f93ad" font-size="16">ANTERIOR landmarks</text>';
      s += '<text x="820" y="848" text-anchor="middle" fill="#7f93ad" font-size="16">POSTERIOR landmarks</text>';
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
    titles.appendChild(el('p', '', 'Dark-mode study canvas for directional terms, planes, cavities, and clinical landmarks.'));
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
