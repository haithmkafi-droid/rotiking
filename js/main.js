const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const geometry = new THREE.TorusKnotGeometry(1.2, 0.3, 200, 32, 3, 4);
const material = new THREE.MeshStandardMaterial({ color: 0xff8c42, metalness: 0.8, roughness: 0.2 });
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

const particleCount = 1500;
const particlesGeometry = new THREE.BufferGeometry();
const particlesPositions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
    particlesPositions[i*3] = (Math.random() - 0.5) * 40;
    particlesPositions[i*3+1] = (Math.random() - 0.5) * 20;
    particlesPositions[i*3+2] = (Math.random() - 0.5) * 30 - 15;
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlesPositions, 3));
const particlesMaterial = new THREE.PointsMaterial({ color: 0xffaa66, size: 0.05 });
const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);
const backLight = new THREE.PointLight(0xff8c42, 0.5);
backLight.position.set(0, 2, -5);
scene.add(backLight);

camera.position.z = 5;

function animate() {
    requestAnimationFrame(animate);
    torusKnot.rotation.x += 0.008;
    torusKnot.rotation.y += 0.012;
    particles.rotation.y += 0.002;
    particles.rotation.x += 0.001;
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('nav ul').classList.toggle('show');
});

document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const msgDiv = document.getElementById('bookingMessage');
    msgDiv.style.display = 'block';
    msgDiv.textContent = '✓ Thank you! Your booking request has been sent. We will confirm within 2 hours.';
    document.getElementById('bookingForm').reset();
    setTimeout(() => {
        msgDiv.style.display = 'none';
    }, 5000);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
            if(document.querySelector('nav ul').classList.contains('show')) {
                document.querySelector('nav ul').classList.remove('show');
            }
        }
    });
});

document.getElementById('bookNowBtn').addEventListener('click', () => {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('orderNowBtn').addEventListener('click', () => {
    alert('Online ordering coming soon! For now, please visit us in person or call your nearest Roti King.');
});
