import * as THREE from "../node_modules/three/build/three.module.js" 
import { OrbitControls } from "../node_modules/three/examples/jsm/controls/OrbitControls.js";
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: "red" } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

camera.position.z = 5;

// instantiate the controls
const controls = new OrbitControls(camera,renderer.domElement); //to add interactivity
controls.enableDamping = true;//for smoothness
controls.autoRotate = true;//to enable auto rotation

const animate = ()=> {
    requestAnimationFrame(animate);//to create a loop
    controls.update();//to update controls
renderer.render(scene, camera);
}
animate();
