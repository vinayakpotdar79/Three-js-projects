import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { Pane } from "tweakpane";

// initialize pane
const pane = new Pane();

// initialize the scene
const scene = new THREE.Scene();

const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({
  color:0xfff700,
})



const sun = new THREE.Mesh(sphereGeometry, sunMaterial);
sun.scale.set(5,5,5);
scene.add(sun);

const earthMaterial = new THREE.MeshBasicMaterial(
  {
    color:"blue"
  }
)

const earth = new THREE.Mesh(sphereGeometry, earthMaterial);
earth.position.x = 10;
scene.add(earth);


const moonMaterial = new THREE.MeshBasicMaterial(
  {
    color:"grey"
  }
)
const moon = new THREE.Mesh(sphereGeometry, moonMaterial);
moon.scale.setScalar(0.3);//scaling XYZ uniformly
moon.position.x = 3;
earth.add(moon);

// initialize the camera
const camera = new THREE.PerspectiveCamera(
  35,
  window.innerWidth / window.innerHeight,
  0.1,
  400
);

camera.position.z = 100;
camera.position.y = 5;

// initialize the renderer
const canvas = document.querySelector("canvas.threejs");
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));


//controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
// controls.maxDistance = 200;
// controls.minDistance = 20

// add resize listener
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

//initialize clock
const clock = new THREE.Clock();

// render loop
const renderloop = () => {
  earth.rotation.y += 0.001;
  const elapsed = clock.getElapsedTime();
  earth.position.x = Math.sin(elapsed) *10 // r *sintheetheetha   
  earth.position.z = Math.cos(elapsed) * 10;

  moon.rotation.y += 0.01;
  moon.position.x = Math.sin(elapsed ) *3;  
  moon.position.z = Math.cos(elapsed) * 3;
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(renderloop);
};


renderloop();