import * as THREE from "three";

import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import { createGroundFloor } from "./house";

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);

camera.position.set(18, 14, 22);

//rendere
const renderer = new THREE.WebGLRenderer({
  antialias: true, //smooth edges
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.shadowMap.enabled = true;

renderer.shadowMap.type = THREE.PCFSoftShadowMap;

//put rendered in webpage
document.body.appendChild(renderer.domElement);

//control
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true; //enable smooth movment

controls.dampingFactor = 0.05;

controls.minDistance = 5;

controls.maxDistance = 60;

controls.maxPolarAngle = Math.PI / 2 - 0.05;

controls.target.set(0, 2, 0);

//lights

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);

scene.add(ambientLight);

const sun = new THREE.DirectionalLight(0xffffff, 2);

sun.position.set(15, 25, 15);
sun.castShadow = true;

sun.shadow.mapSize.width = 2048;

sun.shadow.mapSize.height = 2048;

scene.add(sun);

//ground
const groundGeometry = new THREE.PlaneGeometry(60, 60);

const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x3d8b40 });

const ground = new THREE.Mesh(groundGeometry, groundMaterial);

ground.rotation.x = -Math.PI / 2;

ground.receiveShadow = true;

scene.add(ground);

//foundation
const foundationGeometry = new THREE.BoxGeometry(
  18, // width
  0.3, // height
  12.3008, // depth
);

const foundationMaterial = new THREE.MeshStandardMaterial({
  color: 0xc2a878,
});

const foundation = new THREE.Mesh(foundationGeometry, foundationMaterial);

foundation.position.set(0, 0.2, 0);

foundation.castShadow = true;

foundation.receiveShadow = true;

scene.add(foundation);

const doors = createGroundFloor(scene);

const room1Door = doors[0];
const room2Door = doors[1];
const room3Door = doors[2];

const raycaster = new THREE.Raycaster();

const mouse = new THREE.Vector2();

renderer.domElement.addEventListener("click", (event: MouseEvent) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;

  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const intersects = raycaster.intersectObjects(doors, true);

  if (intersects.length === 0) {
    return;
  }

  const clickedObject = intersects[0].object;

  const clickedDoor = doors.find(
    (door) => door === clickedObject || door.children.includes(clickedObject),
  );

  if (!clickedDoor) {
    return;
  }

  clickedDoor.userData.isOpen = !clickedDoor.userData.isOpen;

  if (clickedDoor === room1Door) {
    // Room 1 door → open inside Room 1
    clickedDoor.userData.targetRotation = clickedDoor.userData.isOpen
      ? Math.PI / 2
      : 0;
  } else if (clickedDoor === room2Door) {
    // Room 2 door → open inside Room 2
    clickedDoor.userData.targetRotation = clickedDoor.userData.isOpen
      ? Math.PI / 2
      : 0;
  } else if (clickedDoor === room3Door) {
    // Room 3 door → open inside Room 3
    clickedDoor.userData.targetRotation = clickedDoor.userData.isOpen
      ? -Math.PI / 2
      : 0;
  }
});

function animate(): void {
  requestAnimationFrame(animate);
  for (const door of doors) {
    const targetRotation = door.userData.targetRotation ?? 0;

    door.rotation.y += (targetRotation - door.rotation.y) * 0.1;
  }

  controls.update();

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
