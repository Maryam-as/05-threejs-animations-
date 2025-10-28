import * as THREE from "three";

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Sizes
const sizes = {
  width: 800,
  height: 600,
};

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.z = 3;
scene.add(camera);

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);

// Clock
const clock = new THREE.Clock(); // THREE.Clock automatically tracks elapsed time since creation

// Animations
const tick = () => {
  // Using Clock simplifies timing — no need to manually compute deltaTime or manage timestamps
  const elapsedTime = clock.getElapsedTime(); // Get total time (in seconds) since the clock started

  // Update objects
  // Rotate the cube based on total elapsed time for smooth, frame-independent motion
  mesh.rotation.y = elapsedTime * Math.PI * 2;

  // Render
  renderer.render(scene, camera);

  window.requestAnimationFrame(tick);
};

tick();
