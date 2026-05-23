import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.128/examples/jsm/loaders/GLTFLoader.js';

// Initialize Scene, Camera, Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Add Lighting to enhance the scene
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Primary point light (soft violet)
const pointLight1 = new THREE.PointLight(0xC77DFF, 1.5, 50);
pointLight1.position.set(5, 5, 5);
scene.add(pointLight1);

// Secondary point light (white-purple mix)
const pointLight2 = new THREE.PointLight(0xF5F0FF, 1, 50);
pointLight2.position.set(-5, -5, -5);
scene.add(pointLight2);

// Load the external 3D model
const loader = new GLTFLoader();
let model;

loader.load(
    'C:\\Users\\lacs.lab\\WebDev\\WebDev_Mission_5\\behemot_cat.glb',
    function (gltf) {
        model = gltf.scene;
        model.scale.set(1, 1, 1);
        model.position.set(0, 0, 0);
        scene.add(model);
    },
    function (xhr) {
        // Optional loading progress
        console.log((xhr.loaded / xhr.total * 100) + '% loaded');
    },
    function (error) {
        console.error('Error loading model:', error);
    }
);

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Smooth slow rotation for the loaded model
    if (model) {
        model.rotation.y += 0.003;
    }

    renderer.render(scene, camera);
}

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start Animation
animate();
