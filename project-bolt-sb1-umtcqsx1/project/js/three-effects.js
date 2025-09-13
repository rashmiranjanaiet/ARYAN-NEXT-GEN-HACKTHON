// Three.js effects and 3D graphics
class ThreeEffectsManager {
    constructor() {
        this.scenes = {};
        this.renderers = {};
        this.cameras = {};
        this.animationFrames = {};
        
        this.init();
    }
    
    init() {
        this.createInteractiveGlobe();
        this.createFloatingParticles();
        this.createMorphingShapes();
        
        // Start render loops
        this.startRenderLoops();
        
        // Handle resize
        window.addEventListener('resize', () => this.handleResize());
    }
    
    // Interactive globe for background section
    createInteractiveGlobe() {
        const container = document.getElementById('interactive-globe');
        if (!container) return;
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(container.offsetWidth, container.offsetHeight);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);
        
        // Create globe geometry
        const geometry = new THREE.SphereGeometry(2, 64, 64);
        
        // Create globe material with texture
        const material = new THREE.MeshPhongMaterial({
            color: 0x2d3748,
            wireframe: true,
            transparent: true,
            opacity: 0.8
        });
        
        const globe = new THREE.Mesh(geometry, material);
        scene.add(globe);
        
        // Add hotspot markers
        this.addHotspots(scene, globe);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0x4299e1, 0.8);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);
        
        // Position camera
        camera.position.z = 5;
        
        // Store references
        this.scenes.globe = scene;
        this.renderers.globe = renderer;
        this.cameras.globe = camera;
        
        // Mouse interaction
        this.setupGlobeInteraction(container, globe, camera);
    }
    
    addHotspots(scene, globe) {
        // Northeast India coordinates (approximate)
        const hotspots = [
            { lat: 26.2006, lng: 92.9376, intensity: 'high' }, // Guwahati
            { lat: 27.4728, lng: 94.9120, intensity: 'medium' }, // Itanagar
            { lat: 25.4670, lng: 91.3662, intensity: 'high' }, // Shillong
            { lat: 23.9408, lng: 91.9882, intensity: 'medium' }, // Agartala
            { lat: 25.6751, lng: 94.1086, intensity: 'high' }, // Imphal
        ];
        
        hotspots.forEach(spot => {
            const phi = (90 - spot.lat) * (Math.PI / 180);
            const theta = (spot.lng + 180) * (Math.PI / 180);
            
            const x = -2 * Math.sin(phi) * Math.cos(theta);
            const y = 2 * Math.cos(phi);
            const z = 2 * Math.sin(phi) * Math.sin(theta);
            
            const markerGeometry = new THREE.SphereGeometry(0.05, 16, 16);
            const markerMaterial = new THREE.MeshBasicMaterial({
                color: spot.intensity === 'high' ? 0xf56565 : 0xed8936,
                emissive: spot.intensity === 'high' ? 0x330000 : 0x331100
            });
            
            const marker = new THREE.Mesh(markerGeometry, markerMaterial);
            marker.position.set(x, y, z);
            
            // Pulsing animation
            marker.userData = { 
                originalScale: 1, 
                pulseSpeed: spot.intensity === 'high' ? 2 : 1.5 
            };
            
            scene.add(marker);
        });
    }
    
    setupGlobeInteraction(container, globe, camera) {
        let mouseX = 0;
        let mouseY = 0;
        let targetRotationX = 0;
        let targetRotationY = 0;
        
        container.addEventListener('mousemove', (event) => {
            const rect = container.getBoundingClientRect();
            mouseX = ((event.clientX - rect.left) / container.offsetWidth) * 2 - 1;
            mouseY = -((event.clientY - rect.top) / container.offsetHeight) * 2 + 1;
            
            targetRotationX = mouseY * 0.2;
            targetRotationY = mouseX * 0.2;
        });
        
        // Smooth rotation
        const animateGlobeRotation = () => {
            globe.rotation.x += (targetRotationX - globe.rotation.x) * 0.05;
            globe.rotation.y += (targetRotationY - globe.rotation.y) * 0.05;
            globe.rotation.z += 0.002; // Continuous rotation
        };
        
        this.animationFrames.globeRotation = animateGlobeRotation;
    }
    
    // Floating particles for hero and CTA sections
    createFloatingParticles() {
        this.createParticleSystem('particles-bg', 100);
        this.createParticleSystem('ctaParticles', 80);
    }
    
    createParticleSystem(containerId, particleCount) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(container.offsetWidth || window.innerWidth, container.offsetHeight || window.innerHeight);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);
        
        // Particle geometry and material
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const velocities = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 20;
            positions[i + 1] = (Math.random() - 0.5) * 20;
            positions[i + 2] = (Math.random() - 0.5) * 20;
            
            velocities[i] = (Math.random() - 0.5) * 0.02;
            velocities[i + 1] = (Math.random() - 0.5) * 0.02;
            velocities[i + 2] = (Math.random() - 0.5) * 0.02;
        }
        
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particles.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
        
        const particleMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 2,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });
        
        const particleSystem = new THREE.Points(particles, particleMaterial);
        scene.add(particleSystem);
        
        camera.position.z = 10;
        
        // Store references
        this.scenes[containerId] = scene;
        this.renderers[containerId] = renderer;
        this.cameras[containerId] = camera;
        
        // Animation function
        const animateParticles = () => {
            const positions = particleSystem.geometry.attributes.position.array;
            const velocities = particleSystem.geometry.attributes.velocity.array;
            
            for (let i = 0; i < positions.length; i += 3) {
                positions[i] += velocities[i];
                positions[i + 1] += velocities[i + 1];
                positions[i + 2] += velocities[i + 2];
                
                // Boundary check
                if (Math.abs(positions[i]) > 10) velocities[i] *= -1;
                if (Math.abs(positions[i + 1]) > 10) velocities[i + 1] *= -1;
                if (Math.abs(positions[i + 2]) > 10) velocities[i + 2] *= -1;
            }
            
            particleSystem.geometry.attributes.position.needsUpdate = true;
        };
        
        this.animationFrames[containerId] = animateParticles;
    }
    
    // Morphing shapes for visual interest
    createMorphingShapes() {
        const containers = document.querySelectorAll('.morph-container');
        
        containers.forEach((container, index) => {
            this.createMorphingShape(container, index);
        });
    }
    
    createMorphingShape(container, index) {
        if (!container) return;
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(container.offsetWidth, container.offsetHeight);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);
        
        // Create morphing geometry
        const geometry = new THREE.SphereGeometry(1, 32, 32);
        const material = new THREE.MeshPhongMaterial({
            color: 0x4299e1,
            transparent: true,
            opacity: 0.7,
            wireframe: Math.random() > 0.5
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        
        // Lighting
        const light = new THREE.DirectionalLight(0xffffff, 1);
        light.position.set(1, 1, 1);
        scene.add(light);
        
        camera.position.z = 3;
        
        // Store references
        const shapeId = `shape_${index}`;
        this.scenes[shapeId] = scene;
        this.renderers[shapeId] = renderer;
        this.cameras[shapeId] = camera;
        
        // Morphing animation
        const animateMorph = () => {
            const time = Date.now() * 0.001;
            const positions = mesh.geometry.attributes.position.array;
            const originalPositions = mesh.geometry.getAttribute('position').array;
            
            for (let i = 0; i < positions.length; i += 3) {
                const vertex = new THREE.Vector3(
                    originalPositions[i],
                    originalPositions[i + 1],
                    originalPositions[i + 2]
                );
                
                vertex.normalize();
                const noise = Math.sin(time + vertex.x * 3) * 0.1;
                vertex.multiplyScalar(1 + noise);
                
                positions[i] = vertex.x;
                positions[i + 1] = vertex.y;
                positions[i + 2] = vertex.z;
            }
            
            mesh.geometry.attributes.position.needsUpdate = true;
            mesh.rotation.y += 0.005;
        };
        
        this.animationFrames[shapeId] = animateMorph;
    }
    
    // Render loops for all scenes
    startRenderLoops() {
        const animate = () => {
            requestAnimationFrame(animate);
            
            // Execute all animation functions
            Object.values(this.animationFrames).forEach(animFn => {
                if (typeof animFn === 'function') {
                    animFn();
                }
            });
            
            // Render all scenes
            Object.keys(this.scenes).forEach(sceneId => {
                const scene = this.scenes[sceneId];
                const camera = this.cameras[sceneId];
                const renderer = this.renderers[sceneId];
                
                if (scene && camera && renderer) {
                    // Pulse animation for globe markers
                    if (sceneId === 'globe') {
                        scene.children.forEach(child => {
                            if (child.userData.originalScale) {
                                const pulse = Math.sin(Date.now() * 0.001 * child.userData.pulseSpeed) * 0.3 + 1;
                                child.scale.setScalar(pulse);
                            }
                        });
                    }
                    
                    renderer.render(scene, camera);
                }
            });
        };
        
        animate();
    }
    
    // Handle window resize
    handleResize() {
        Object.keys(this.renderers).forEach(rendererId => {
            const renderer = this.renderers[rendererId];
            const camera = this.cameras[rendererId];
            
            if (renderer && camera) {
                const container = renderer.domElement.parentElement;
                
                if (container) {
                    const width = container.offsetWidth || window.innerWidth;
                    const height = container.offsetHeight || window.innerHeight;
                    
                    camera.aspect = width / height;
                    camera.updateProjectionMatrix();
                    renderer.setSize(width, height);
                }
            }
        });
    }
    
    // Cleanup function
    destroy() {
        // Stop animation frames
        Object.keys(this.animationFrames).forEach(key => {
            delete this.animationFrames[key];
        });
        
        // Dispose of Three.js resources
        Object.values(this.renderers).forEach(renderer => {
            if (renderer.domElement && renderer.domElement.parentElement) {
                renderer.domElement.parentElement.removeChild(renderer.domElement);
            }
            renderer.dispose();
        });
        
        Object.values(this.scenes).forEach(scene => {
            scene.children.forEach(child => {
                if (child.geometry) child.geometry.dispose();
                if (child.material) {
                    if (child.material.map) child.material.map.dispose();
                    child.material.dispose();
                }
            });
        });
        
        // Clear references
        this.scenes = {};
        this.renderers = {};
        this.cameras = {};
        this.animationFrames = {};
    }
}

// Initialize Three.js effects when DOM is loaded
let threeEffectsManager;

document.addEventListener('DOMContentLoaded', () => {
    // Check if Three.js is loaded
    if (typeof THREE !== 'undefined') {
        threeEffectsManager = new ThreeEffectsManager();
    } else {
        console.warn('Three.js not loaded, 3D effects disabled');
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (threeEffectsManager) {
        threeEffectsManager.destroy();
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThreeEffectsManager;
}