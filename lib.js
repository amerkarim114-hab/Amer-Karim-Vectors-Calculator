// Amer Karim Vectors Calculator (no DOM, 2D and 3D)
(function (root) {
  'use strict';

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function vec(v, name) {
    if (!v || !v.length || v.length < 2 || v.length > 3) throw new Error('المتجه ' + name + ' لازم يكون ثنائي أو ثلاثي الأبعاد');
    return v.map(function (x, i) { return real(x, name + (i + 1)); });
  }

  function magnitude(v) {
    v = vec(v, 'a');
    return Math.sqrt(v.reduce(function (s, x) { return s + x * x; }, 0));
  }

  function direction2(v) {
    v = vec(v, 'a');
    if (v.length !== 2) throw new Error('الاتجاه بالدرجات للمتجه الثنائي فقط');
    if (v[0] === 0 && v[1] === 0) throw new Error('المتجه الصفري ليس له اتجاه');
    var deg = Math.atan2(v[1], v[0]) * 180 / Math.PI;
    return deg < 0 ? deg + 360 : deg;
  }

  function components(mag, angleDeg) {
    mag = real(mag, 'المقدار');
    var th = real(angleDeg, 'الزاوية') * Math.PI / 180;
    return { x: mag * Math.cos(th), y: mag * Math.sin(th) };
  }

  function add(list) {
    if (!list || !list.length) throw new Error('محتاج متجهًا واحدًا على الأقل');
    var dim = list[0].length, out = [];
    for (var i = 0; i < dim; i++) out.push(0);
    list.forEach(function (v) {
      v = vec(v, 'a');
      if (v.length !== dim) throw new Error('كل المتجهات لازم تكون بنفس الأبعاد');
      v.forEach(function (x, i) { out[i] += x; });
    });
    return out;
  }

  function subtract(a1, b1) {
    a1 = vec(a1, 'a'); b1 = vec(b1, 'b');
    if (a1.length !== b1.length) throw new Error('المتجهان لازم يكونا بنفس الأبعاد');
    return a1.map(function (x, i) { return x - b1[i]; });
  }

  function scale(v, k) { return vec(v, 'a').map(function (x) { return x * real(k, 'k'); }); }

  function unit(v) {
    var m = magnitude(v);
    if (m === 0) throw new Error('المتجه الصفري ليس له اتجاه');
    return vec(v, 'a').map(function (x) { return x / m; });
  }

  function dot(a1, b1) {
    a1 = vec(a1, 'a'); b1 = vec(b1, 'b');
    if (a1.length !== b1.length) throw new Error('المتجهان لازم يكونا بنفس الأبعاد');
    return a1.reduce(function (s, x, i) { return s + x * b1[i]; }, 0);
  }

  function cross(a1, b1) {
    a1 = vec(a1, 'a'); b1 = vec(b1, 'b');
    if (a1.length !== 3 || b1.length !== 3) throw new Error('الضرب الاتجاهي يحتاج متجهين ثلاثيي الأبعاد');
    return [
      a1[1] * b1[2] - a1[2] * b1[1],
      a1[2] * b1[0] - a1[0] * b1[2],
      a1[0] * b1[1] - a1[1] * b1[0]
    ];
  }

  function angleBetween(a1, b1) {
    var m1 = magnitude(a1), m2 = magnitude(b1);
    if (m1 === 0 || m2 === 0) throw new Error('المتجه الصفري ليس له زاوية');
    var c = dot(a1, b1) / (m1 * m2);
    c = Math.max(-1, Math.min(1, c));
    return Math.acos(c) * 180 / Math.PI;
  }

  function projection(a1, b1) {
    var mb = magnitude(b1);
    if (mb === 0) throw new Error('لا يمكن المسقط على متجه صفري');
    var k = dot(a1, b1) / (mb * mb);
    return vec(b1, 'b').map(function (x) { return x * k; });
  }

  function relativeVelocity(va, vb) { return subtract(va, vb); }

  var api = {
    magnitude: magnitude, direction2: direction2, components: components, add: add,
    subtract: subtract, scale: scale, unit: unit, dot: dot, cross: cross,
    angleBetween: angleBetween, projection: projection, relativeVelocity: relativeVelocity
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.VecCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
