import * as THREE from 'three';

export function initThreeScene(containerId) {
  const container = document.getElementById(containerId);

  if (!container) {
    throw new Error(`Three.js container "${containerId}" was not found.`);
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101522);

  const getSize = () => ({
    width: Math.max(container.clientWidth, 1),
    height: Math.max(container.clientHeight, 1),
  });
  const { width, height } = getSize();
  const camera = new THREE.PerspectiveCamera(
    75,
    width / height,
    0.1,
    1000
  );
  camera.position.z = 4;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
  const material = new THREE.MeshStandardMaterial({
    color: 0x72e6c1,
    metalness: 0.25,
    roughness: 0.35,
  });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x394568, 2));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);

  // THREE.Timer replaces the deprecated THREE.Clock (r183+). It must be
  // updated once per frame; connecting it to the document pauses time while
  // the tab is hidden, so the cube does not jump when you come back.
  const timer = new THREE.Timer();
  timer.connect(document);
  let animationFrameId;
  let disposed = false;

  function animate(timestamp) {
    if (disposed) return;
    animationFrameId = requestAnimationFrame(animate);
    timer.update(timestamp);
    const delta = timer.getDelta();
    cube.rotation.x += delta * 0.6;
    cube.rotation.y += delta * 0.8;
    renderer.render(scene, camera);
  }
  animationFrameId = requestAnimationFrame(animate);

  const resizeObserver = new ResizeObserver(() => {
    const size = getSize();
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
    renderer.setSize(size.width, size.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  });
  resizeObserver.observe(container);

  return function disposeThreeScene() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(animationFrameId);
    timer.dispose();
    resizeObserver.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
