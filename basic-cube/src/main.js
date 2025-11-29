import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial({
  color:"red",
  // wireframe:true
});const cube = new THREE.Mesh( geometry, material );
const cube2 = new THREE.Mesh( geometry, material );
const cube3 = new THREE.Mesh( geometry, material );

// ADD CLEAR EDGES
const edges = new THREE.EdgesGeometry(geometry);
const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
const line = new THREE.LineSegments(edges, lineMaterial);
cube.add(line);  // attach edges to cube

// const group = new THREE.Group();
// group.add(cube);
// group.add(cube2);
// group.add(cube3);

// cube2.position.x = 2;
// cube3.position.x = -2;
// cube2.position.y = 2;
// cube3.position.y = 2;
// group.scale.y = 2;
// group.scale.x = 2;

// scene.add( group );

scene.add( cube );

// cube.position.y=1;
// cube.rotation.y=new THREE.MathUtils.degToRad(45);


const AxesHelper = new THREE.AxesHelper(5);
// scene.add(AxesHelper);
cube.add(AxesHelper)

camera.position.z = 3;

// instantiate the controls
const controls = new OrbitControls(camera,renderer.domElement); //to add interactivity
controls.enableDamping = true;//for smoothness
// controls.autoRotate = true;//to enable auto rotation

// handle window resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix(); // must be called after changing aspect
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
const animate = ()=> {
  //   cube.rotation.x += 0.01;
  // cube.rotation.y += 0.01;

  const deltaTime = clock.getDelta();//difference in time between current and last frame in seconds
  cube.rotation.y += THREE.MathUtils.degToRad(10) * deltaTime;//rotate 10 degrees per second

    requestAnimationFrame(animate);//to create a loop
    controls.update();//to update controls
renderer.render(scene, camera);
}
animate();
