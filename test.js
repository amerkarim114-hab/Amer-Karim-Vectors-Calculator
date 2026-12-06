const V = require('./lib.js');
const a = require('assert');
const close = (x, y, e) => a.ok(Math.abs(x - y) < (e || 1e-9), x + ' != ' + y);
const closeVec = (u, v, e) => { a.strictEqual(u.length, v.length); u.forEach((x, i) => close(x, v[i], e)); };

close(V.magnitude([3, 4]), 5);
close(V.magnitude([1, 2, 2]), 3);
close(V.direction2([1, 0]), 0);
close(V.direction2([0, 1]), 90);
close(V.direction2([-1, 0]), 180);
close(V.direction2([0, -1]), 270);

closeVec([V.components(10, 0).x, V.components(10, 0).y], [10, 0]);
const c30 = V.components(10, 30);
close(c30.x, 8.660254, 1e-6); close(c30.y, 5, 1e-9);
close(V.magnitude([c30.x, c30.y]), 10);

closeVec(V.add([[1, 2], [3, 4]]), [4, 6]);
closeVec(V.add([[1, 2, 3], [1, 1, 1], [-1, 0, 2]]), [1, 3, 6]);
closeVec(V.subtract([5, 7], [2, 3]), [3, 4]);
closeVec(V.scale([1, -2, 3], 2), [2, -4, 6]);
a.throws(() => V.add([[1, 2], [1, 2, 3]]));

close(V.magnitude(V.unit([3, 4])), 1);
a.throws(() => V.unit([0, 0]));

close(V.dot([1, 2, 3], [4, 5, 6]), 32);
close(V.dot([1, 0], [0, 1]), 0);
closeVec(V.cross([1, 0, 0], [0, 1, 0]), [0, 0, 1]);
closeVec(V.cross([2, 3, 4], [5, 6, 7]), [-3, 6, -3]);
close(V.dot(V.cross([1, 2, 3], [4, 5, 6]), [1, 2, 3]), 0);

close(V.angleBetween([1, 0], [0, 1]), 90);
close(V.angleBetween([1, 0], [1, 1]), 45);
close(V.angleBetween([1, 0], [-1, 0]), 180);
close(V.angleBetween([1, 0, 0], [0, 0, 1]), 90);

closeVec(V.projection([3, 4], [1, 0]), [3, 0]);
closeVec(V.projection([2, 2], [2, 0]), [2, 0]);

closeVec(V.relativeVelocity([5, 0], [3, 0]), [2, 0]);
close(V.magnitude(V.relativeVelocity([0, 5], [3, 0])), Math.sqrt(34));

a.throws(() => V.magnitude([1]));
a.throws(() => V.magnitude([]));
a.throws(() => V.direction2([0, 0]));
a.throws(() => V.cross([1, 2], [3, 4]));
a.throws(() => V.angleBetween([0, 0], [1, 1]));
a.throws(() => V.projection([1, 1], [0, 0]));
a.throws(() => V.add([]));

let seed = 37;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const rv = () => [(rnd() - 0.5) * 20, (rnd() - 0.5) * 20, (rnd() - 0.5) * 20];
for (let i = 0; i < 500; i++) {
  const p = rv(), q = rv();
  const mp = V.magnitude(p), mq = V.magnitude(q);
  if (mp < 1e-6 || mq < 1e-6) continue;
  const th = V.angleBetween(p, q) * Math.PI / 180;
  close(V.dot(p, q), mp * mq * Math.cos(th), 1e-8);
  close(V.magnitude(V.cross(p, q)), mp * mq * Math.sin(th), 1e-8);
  close(V.dot(V.cross(p, q), p), 0, 1e-8);
  close(V.dot(V.cross(p, q), q), 0, 1e-8);
  const sum = V.add([p, q]);
  close(Math.pow(V.magnitude(sum), 2), mp * mp + mq * mq + 2 * V.dot(p, q), 1e-8);
  const proj = V.projection(p, q);
  const perp = V.subtract(p, proj);
  closeVec(V.add([proj, perp]), p, 1e-9);
  close(V.dot(proj, perp), 0, 1e-8);
  close(V.magnitude(V.unit(p)), 1, 1e-12);
  a.ok(V.angleBetween(V.unit(p), p) < 1e-3, 'unit angle ' + V.angleBetween(V.unit(p), p));
}
console.log('vectors tests passed (500 random cases)');
