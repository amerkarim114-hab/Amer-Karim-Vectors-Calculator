<!-- ak-author -->
<p align="center">
  <a href="https://eng-amer-karim.vercel.app"><img src="author.png" width="88" height="88" alt="Eng. Amer Karim"></a><br>
  <a href="https://eng-amer-karim.vercel.app"><b>Eng. Amer Karim</b> — Senior 2027 · One Day or Day One</a>
</p>

---

# Amer Karim Vectors Calculator

Vectors for secondary-school physics and maths: components from magnitude and angle, adding and subtracting, the dot and cross products, the angle between two vectors, projection and relative velocity.

## What it does

- **Components and magnitude:** a magnitude and an angle turn into x and y components (and back), with the direction in degrees measured anticlockwise from the x axis.
- **Adding vectors:** the resultant of any number of vectors, its magnitude and direction, the difference `A − B`, and the angle between them.
- **Dot and cross products:** `A·B`, `A×B` for three-dimensional vectors, the magnitude of the cross product, both magnitudes and the angle between the vectors.
- **Projection and relative velocity:** the projection of one vector on another, the perpendicular part left over, and the velocity of a body relative to a moving frame (a boat in a current, for example).

## Files

| File | Purpose |
|---|---|
| `index.html` | the page (Arabic, right to left) |
| `lib.js` | the maths: magnitude, direction, components, add, dot, cross, angle, projection |
| `test.js` | Node tests: known values plus 500 random cases |

## Tests

```
node test.js
```

Checks the 3-4-5 triangle, the four cardinal directions, components at 30 degrees, adding and subtracting, unit vectors, `A·B = 32` for (1,2,3) and (4,5,6), the cross product of the axes, the angles between familiar vectors, projection, a boat in a current, and the validation errors. Then 500 random cases check `A·B = |A||B|cos θ` and `|A×B| = |A||B|sin θ`, that the cross product is perpendicular to both, the parallelogram law, that the projection plus its perpendicular part rebuilds the original vector and they are perpendicular, and that a unit vector keeps the direction.

## Live

https://amerkarim114-hab.github.io/Amer-Karim-Vectors-Calculator/

## Author

Amer Karim. Unofficial student tool.
