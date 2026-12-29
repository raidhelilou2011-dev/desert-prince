import * as THREE from 'three';

export function createMovement(player) {
  const keys = {
    forward: false,
    backward: false,
    left: false,
    right: false,
  };

  window.addEventListener('keydown', (event) => {
    if (event.key === 'w' || event.key === 'ArrowUp') keys.forward = true;
    if (event.key === 's' || event.key === 'ArrowDown') keys.backward = true;
    if (event.key === 'a' || event.key === 'ArrowLeft') keys.left = true;
    if (event.key === 'd' || event.key === 'ArrowRight') keys.right = true;
  });

  window.addEventListener('keyup', (event) => {
    if (event.key === 'w' || event.key === 'ArrowUp') keys.forward = false;
    if (event.key === 's' || event.key === 'ArrowDown') keys.backward = false;
    if (event.key === 'a' || event.key === 'ArrowLeft') keys.left = false;
    if (event.key === 'd' || event.key === 'ArrowRight') keys.right = false;
  });

  return function updateMovement(delta) {
    const speed = 4;
    const direction = new THREE.Vector3(
      Number(keys.right) - Number(keys.left),
      0,
      Number(keys.backward) - Number(keys.forward)
    );

    if (direction.lengthSq() > 0) {
      direction.normalize();
      player.position.addScaledVector(direction, speed * delta);
      player.rotation.y = Math.atan2(direction.x, direction.z);
    }
  };
}
