const planWidth = 860;
const planHeight = 645;
const survey = '#74845e';
const wall = '#35442c';
const fixture = '#687555';

// Coordinates follow the project's Studio 01 plan illustration at its 860 px size.
const roomStrokes = [
  { at: 0.06, duration: 0.14, width: 1.6, color: survey, points: [[139, 624], [150, 638]] },
  { at: 0.11, duration: 0.15, width: 1.6, color: survey, points: [[814, 624], [825, 638]] },
  { at: 0.20, duration: 0.30, width: 1.5, color: survey, points: [[144, 632], [820, 632]] },
  { at: 0.29, duration: 0.29, width: 3.5, color: wall, points: [[142, 628], [142, 324], [181, 324]] },
  { at: 0.35, duration: 0.30, width: 3.2, color: wall, points: [[143, 250], [143, 211], [56, 211], [56, 40], [145, 40], [145, 63], [218, 63]] },
  { at: 0.44, duration: 0.33, width: 3.7, color: wall, points: [[218, 63], [218, 24], [705, 24]] },
  { at: 0.52, duration: 0.33, width: 3.7, color: wall, points: [[705, 24], [826, 146], [826, 506]] },
  { at: 0.61, duration: 0.37, width: 3.7, color: wall, points: [[826, 506], [710, 612], [589, 612], [589, 617], [142, 617]] },
  { at: 0.68, duration: 0.44, width: 1.8, color: wall, points: [[153, 252], [179, 252], [179, 124], [216, 89], [232, 89], [232, 45], [366, 45]] },
  { at: 0.75, duration: 0.42, width: 1.6, color: wall, points: [[367, 43], [694, 43], [811, 152], [811, 507], [704, 599], [572, 599]] },
  { at: 0.79, duration: 0.40, width: 1.6, color: wall, points: [[571, 601], [263, 603], [153, 603], [153, 370], [198, 370], [198, 336], [153, 336]] },
  { at: 0.83, duration: 0.28, width: 1.5, color: fixture, points: [[143, 253], [85, 253], [87, 267], [91, 280], [99, 294], [110, 305], [123, 314], [142, 323]] },
  { at: 0.87, duration: 0.21, width: 1.8, color: fixture, points: [[255, 54], [367, 54], [367, 122], [255, 122], [255, 54]] },
  { at: 0.91, duration: 0.21, width: 1.8, color: fixture, points: [[577, 54], [682, 54], [682, 107], [577, 107], [577, 54]] },
  { at: 0.96, duration: 0.20, width: 1.8, color: fixture, points: [[738, 183], [790, 183], [790, 333], [738, 333], [738, 183]] },
  { at: 1.00, duration: 0.21, width: 1.8, color: fixture, points: [[179, 372], [211, 372], [211, 516], [179, 516], [179, 372]] },
  { at: 1.04, duration: 0.22, width: 1.8, color: fixture, points: [[263, 560], [443, 560], [443, 592], [263, 592], [263, 560]] },
];

const treatmentStrokes = [
  ...Array.from({ length: 12 }, (_, i) => [[263 + i * 8.6, 60], [263 + i * 8.6, 119]]),
  ...Array.from({ length: 11 }, (_, i) => [[583 + i * 9.1, 59], [583 + i * 9.1, 104]]),
  ...Array.from({ length: 14 }, (_, i) => [[742, 189 + i * 10.1], [786, 189 + i * 10.1]]),
  ...Array.from({ length: 13 }, (_, i) => [[183, 377 + i * 10.6], [207, 377 + i * 10.6]]),
  ...Array.from({ length: 18 }, (_, i) => [[269 + i * 9.3, 563], [269 + i * 9.3, 589]]),
].map((points, index) => ({ at: 1.05 + index * 0.0065, duration: 0.13, width: 1.25, color: fixture, points }));

const strokes = [...roomStrokes, ...treatmentStrokes].map((stroke) => {
  const segments = stroke.points.slice(1).map(([x, y], i) => {
    const [startX, startY] = stroke.points[i];
    return { x, y, startX, startY, length: Math.hypot(x - startX, y - startY) };
  });
  return { ...stroke, segments, length: segments.reduce((sum, part) => sum + part.length, 0) };
});

function trace(context, stroke, fraction) {
  let remaining = stroke.length * fraction;
  context.strokeStyle = stroke.color;
  context.lineWidth = stroke.width;
  context.beginPath();
  context.moveTo(...stroke.points[0]);
  for (const segment of stroke.segments) {
    const ratio = Math.min(1, remaining / segment.length);
    context.lineTo(
      segment.startX + (segment.x - segment.startX) * ratio,
      segment.startY + (segment.y - segment.startY) * ratio,
    );
    remaining -= segment.length;
    if (remaining <= 0) break;
  }
  context.stroke();
}

export function prepareHeroDrawing(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return null;
  let elapsed = 0;

  function paint(time) {
    elapsed = time;
    context.clearRect(0, 0, planWidth, planHeight);
    for (const stroke of strokes) {
      if (time <= stroke.at) continue;
      trace(context, stroke, Math.min(1, (time - stroke.at) / stroke.duration));
    }
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.ceil(clientWidth * density);
    canvas.height = Math.ceil(clientHeight * density);
    context.setTransform(canvas.width / planWidth, 0, 0, canvas.height / planHeight, 0, 0);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    paint(elapsed);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return { paint, dispose: () => observer.disconnect() };
}
