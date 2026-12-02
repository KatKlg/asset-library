/**
 * GradientSky — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/GradientSky.js
import * as THREE2 from "three/webgpu";

// output/app/grass/sky.js
import * as THREE from "three/webgpu";
import {
  Fn,
  uniform,
  vec3,
  float,
  normalize,
  dot,
  pow,
  mix,
  abs,
  smoothstep,
  max
} from "three/tsl";
function makeSky() {
  const sunDir = uniform(new THREE.Vector3(0.4, 0.55, 0.6).normalize());
  const zenithColor = vec3(0.16, 0.34, 0.62);
  const horizonColor = vec3(0.68, 0.77, 0.85);
  const groundHaze = vec3(0.52, 0.58, 0.55);
  const sunTint = vec3(1, 0.94, 0.82);
  const sample = Fn(([rayDir]) => {
    const dir = normalize(rayDir);
    const y = dir.y;
    const grad = mix(horizonColor, zenithColor, pow(y.clamp(0, 1), 0.55));
    const base = mix(groundHaze, grad, smoothstep(-0.12, 0.02, y)).toVar();
    base.addAssign(vec3(0.7, 0.72, 0.7).mul(pow(float(1).sub(abs(y)), 9)).mul(0.22));
    const sd = max(dot(dir, sunDir), 0);
    base.addAssign(sunTint.mul(pow(sd, 6).mul(0.05)));
    base.addAssign(sunTint.mul(pow(sd, 120).mul(0.25)));
    base.addAssign(sunTint.mul(pow(sd, 2600).mul(40)));
    return base.mul(0.55);
  });
  function setSunAngles(elevationDeg, azimuthDeg) {
    const el = elevationDeg * Math.PI / 180;
    const az = azimuthDeg * Math.PI / 180;
    sunDir.value.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
  }
  setSunAngles(29, 215);
  return { sample, sunDir, setSunAngles };
}

// .tmp/extract/entries/GradientSky.js
function createGradientSky(params = {}) {
  const sky = makeSky();
  const elevation = params.elevation ?? 29;
  const azimuth = params.azimuth ?? 215;
  sky.setSunAngles(elevation, azimuth);
  return sky;
}
export {
  createGradientSky
};
