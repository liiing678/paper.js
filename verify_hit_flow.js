// Standalone verification: hit-flow=group-rotate;clip-child;query-old;query-new;query-edge
// Run: node verify_hit_flow.js

const paper = require('./dist/paper-full.js');
paper.setup([800, 800]);

// ── Build: clipped thumbnail group ──
const clipRect = new paper.Path.Rectangle({
  point: [100, 100],
  size: [400, 400],
  fillColor: null,
  clipMask: true
});
clipRect.name = 'clip';

const icon = new paper.Path.Rectangle({
  point: [250, 150],
  size: [80, 80],
  fillColor: '#336699'
});
icon.name = 'icon';

const group = new paper.Group([clipRect, icon]);
group.clipped = true;
group.name = 'group';

// ── Record old position ──
const oldCenter = icon.bounds.center.clone();
const oldPoint = new paper.Point(oldCenter.x, oldCenter.y);

// ── Rotate ──
group.rotate(45);

// ── Compute new position ──
const cos = Math.cos(Math.PI / 4), sin = Math.sin(Math.PI / 4);
const gcx = group.position.x, gcy = group.position.y;
const nx = gcx + (oldCenter.x - gcx) * cos - (oldCenter.y - gcy) * sin;
const ny = gcy + (oldCenter.x - gcx) * sin + (oldCenter.y - gcy) * cos;
const newPoint = new paper.Point(nx, ny);

// ── Edge point ──
const edgePoint = new paper.Point(100, 300);

// ── Query ──
function hitName(pt) {
  const hit = paper.project.hitTest(pt);
  return hit ? (hit.item.name || hit.item._class) : 'MISS';
}

// ── Hit Table ──
console.log('Hit Table: group-rotate;clip-child;query-old;query-new;query-edge');
console.log('─'.repeat(52));
console.log('query-old   [' + oldPoint.x.toFixed(0).padStart(3) + ',' + oldPoint.y.toFixed(0).padStart(3) + ']  ' + hitName(oldPoint));
console.log('query-new   [' + newPoint.x.toFixed(0).padStart(3) + ',' + newPoint.y.toFixed(0).padStart(3) + ']  ' + hitName(newPoint));
console.log('query-edge  [' + edgePoint.x.toFixed(0).padStart(3) + ',' + edgePoint.y.toFixed(0).padStart(3) + ']  ' + hitName(edgePoint));
console.log('─'.repeat(52));
