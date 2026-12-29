import * as THREE from 'three';
import { CONFIG } from '../config.js';

export function createRenderer(container) {
  const renderer = new THREE.WebGLRenderer({
    antialias: CONFIG.antialias,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, CONFIG.maxPixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.append(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', () => {
    console.error('WebGL context lost. Reload the page.');
  });
  return renderer;
}
