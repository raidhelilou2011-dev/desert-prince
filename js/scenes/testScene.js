
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CONFIG } from '../config.js';
import { createPlayer } from '../player/player.js';
import { createMovement } from '../player/movement.js';

export function createTestScene(canvas) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87a7c7);

  const camera = new THREE.PerspectiveCamera(
    CONFIG.fov,
    window.innerWidth / window.innerHeight,
    0.1,
    200
  );

  camera.position.set(6, 5, 8);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 1, 0);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.update();

  scene.add(new THREE.HemisphereLight(0xfff1d6, 0x5a4a38, 1.6));

  const sun = new THREE.DirectionalLight(0xffffff, 1.8);
  sun.position.set(5, 10, 4);
  scene.add(sun);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshLambertMaterial({ color: 0xc9a66b })
  );

  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  scene.add(new THREE.GridHelper(30, 30, 0x6b5436, 0x8d744d));

  const player = createPlayer(scene);
  const updateMovement = createMovement(player);

  return {
    scene,
    camera,

    update(delta) {
      updateMovement(delta);
      controls.target.set(
        player.position.x,
        1,
        player.position.z
      );
      controls.update();
    },
  };
}
