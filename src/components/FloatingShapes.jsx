import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function FloatingShapes() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const shapes = [];
    const cyan = new THREE.Color("#4fd8c4");
    const amber = new THREE.Color("#f0a868");
    const colors = [cyan, amber, new THREE.Color("#8b90a0")];

    // Create various 3D shapes
    const geometries = [
      new THREE.IcosahedronGeometry(0.8, 4),
      new THREE.OctahedronGeometry(1, 2),
      new THREE.TetrahedronGeometry(1.2, 2),
      new THREE.TorusGeometry(0.7, 0.2, 16, 32),
      new THREE.DodecahedronGeometry(0.9, 0),
    ];

    for (let i = 0; i < 12; i++) {
      const geo = geometries[i % geometries.length];
      const color = colors[i % colors.length];
      const mat = new THREE.MeshPhongMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.3,
        wireframe: Math.random() > 0.5,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 40
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      mesh.velocity = {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.01,
      };
      mesh.rotationSpeed = {
        x: (Math.random() - 0.5) * 0.01,
        y: (Math.random() - 0.5) * 0.01,
        z: (Math.random() - 0.5) * 0.01,
      };
      scene.add(mesh);
      shapes.push(mesh);
    }

    // Lighting
    const light1 = new THREE.PointLight(0x4fd8c4, 1);
    light1.position.set(30, 30, 30);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xf0a868, 0.8);
    light2.position.set(-30, -30, 30);
    scene.add(light2);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouse = (e) => {
      const rect = mount.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouse);

    let raf;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        shapes.forEach((shape, i) => {
          // Orbital motion
          shape.position.x += shape.velocity.x;
          shape.position.y += shape.velocity.y;
          shape.position.z += shape.velocity.z;

          // Rotation
          shape.rotation.x += shape.rotationSpeed.x;
          shape.rotation.y += shape.rotationSpeed.y;
          shape.rotation.z += shape.rotationSpeed.z;

          // Wrap around
          if (Math.abs(shape.position.x) > 40) shape.velocity.x *= -1;
          if (Math.abs(shape.position.y) > 40) shape.velocity.y *= -1;
          if (Math.abs(shape.position.z) > 30) shape.velocity.z *= -1;

          // Pulsing effect
          const scale = 1 + Math.sin(t + i) * 0.15;
          shape.scale.set(scale, scale, scale);

          // Mouse interaction
          shape.position.x += mouseX * 0.02;
          shape.position.y -= mouseY * 0.02;
        });

        camera.position.x = mouseX * 3;
        camera.position.y = -mouseY * 3;
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouse);
      renderer.dispose();
      geometries.forEach((g) => g.dispose());
      shapes.forEach((shape) => {
        shape.material.dispose();
      });
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="floating-shapes" aria-hidden="true" />;
}
