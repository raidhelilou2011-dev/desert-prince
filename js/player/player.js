
import * as THREE from 'three';

export function createPlayer(scene) {
  const player = new THREE.Group();

  // Body
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.35, 0.8, 4, 8),
    new THREE.MeshStandardMaterial({ color: 0x9b2525 })
  );

  body.position.y = 1;
  player.add(body);

  // Head
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xd9a477 })
  );

  head.position.y = 1.75;
  player.add(head);

  player.position.set(0, 0, 0);
  scene.add(player);

  return player;
}
