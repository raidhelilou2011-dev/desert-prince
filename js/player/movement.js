
import * as THREE from 'three';

export function createMovement(player) {
  const keys = {
    forward: false,
    backward: false,
    left: false,
    right: false,
  };

  const buttons = {};

  const directions = [
    { name: 'forward', x: 0, y: -65 },
    { name: 'backward', x: 0, y: 65 },
    { name: 'left', x: -65, y: 0 },
    { name: 'right', x: 65, y: 0 },
  ];

  const pad = document.createElement('div');

  Object.assign(pad.style, {
    position: 'fixed',
    left: '25px',
    bottom: '25px',
    width: '170px',
    height: '170px',
    zIndex: '9999',
    borderRadius: '50%',
    background: 'rgba(0,0,0,0.25)',
    border: '2px solid white',
    touchAction: 'none',
  });

  directions.forEach((direction) => {
    const button = document.createElement('button');

    button.textContent = {
      forward: '▲',
      backward: '▼',
      left: '◀',
      right: '▶',
    }[direction.name];

    Object.assign(button.style, {
      position: 'absolute',
      width: '55px',
      height: '55px',
      left: `calc(50% + ${direction.x}px - 27px)`,
      top: `calc(50% + ${direction.y}px - 27px)`,
      borderRadius: '50%',
      border: '1px solid white',
      background: 'rgba(40,40,40,0.8)',
      color: 'white',
      fontSize: '22px',
      touchAction: 'none',
    });

    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      keys[direction.name] = true;
      button.setPointerCapture(event.pointerId);
    });

    const release = () => {
      keys[direction.name] = false;
    };

    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);

    pad.appendChild(button);
  });

  document.body.appendChild(pad);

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
    const direction = new THREE.Vector3(
      Number(keys.right) - Number(keys.left),
      0,
      Number(keys.backward) - Number(keys.forward)
    );

    if (direction.lengthSq() > 0) {
      direction.normalize();
      player.position.addScaledVector(direction, 4 * delta);
      player.rotation.y = Math.atan2(direction.x, direction.z);
    }
  };
}
