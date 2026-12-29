import { setProgress, hideLoading, showLoadingError } from './core/loading.js';

async function start() {
  try {
    setProgress(20, 'Loading engine…');
    // Dynamic imports so a CDN or file-path failure is caught and reported.
    const THREE = await import('three');
    const { createRenderer } = await import('./core/renderer.js');
    setProgress(60, 'Building scene…');
    const { createTestScene } = await import('./scenes/testScene.js');

    const renderer = createRenderer(document.getElementById('game'));
    const world = createTestScene(renderer.domElement);

    window.addEventListener('resize', () => {
      world.camera.aspect = window.innerWidth / window.innerHeight;
      world.camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const hud = document.getElementById('hud');
    const timer = new THREE.Timer();
    timer.connect(document); // no time jump after switching apps
    let frames = 0, elapsed = 0;

    renderer.setAnimationLoop((time) => {
      timer.update(time);
      const delta = timer.getDelta();
      world.update(Math.min(delta, 0.05));
      renderer.render(world.scene, world.camera);
      frames++;
      elapsed += delta;
      if (elapsed >= 0.5) {
        hud.textContent = `FPS: ${Math.round(frames / elapsed)} | Draw calls: ${renderer.info.render.calls}`;
        frames = 0;
        elapsed = 0;
      }
    });

    setProgress(100, 'Ready');
    hideLoading();
    console.log('Started. Three.js r' + THREE.REVISION);
  } catch (error) {
    showLoadingError();
    console.error(error);
  }
}

start();
