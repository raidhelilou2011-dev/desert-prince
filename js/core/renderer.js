import * as THREE from 'three';
import { CONFIG } from '../config.js';

export function createRenderer(container) {
  if (!container) {
    throw new Error('Game container not found');
  }

  const renderer = new THREE.WebGLRenderer({
    antialias: false,
    powerPreference: 'default',
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  container.appendChild(renderer.domElement);

  return renderer;
}
