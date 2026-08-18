import { useEffect, useRef } from "react";
import * as THREE from "three";

// The hero signature: a small orchestrator graph, echoing the multi-agent /
// RAG systems the site owner actually builds. Nodes = agents. Lines = the
// context passed between them. A light pulse travels each edge, standing
// in for a request being routed through the system.
export default function AgentGraph() {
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
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 13;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    // --- Graph topology: one orchestrator, satellite agents around it ---
    const NODE_COUNT = 9;
    const nodes = [];
    const cyan = new THREE.Color("#4fd8c4");
    const amber = new THREE.Color("#f0a868");

    const nodeGeo = new THREE.SphereGeometry(0.09, 16, 16);
    const orchestratorGeo = new THREE.SphereGeometry(0.15, 20, 20);

    // orchestrator at center
    const orchestratorMat = new THREE.MeshBasicMaterial({ color: amber });
    const orchestrator = new THREE.Mesh(orchestratorGeo, orchestratorMat);
    orchestrator.position.set(0, 0, 0);
    scene.add(orchestrator);
    nodes.push({ mesh: orchestrator, base: new THREE.Vector3(0, 0, 0), phase: 0 });

    for (let i = 0; i < NODE_COUNT; i++) {
      const angle = (i / NODE_COUNT) * Math.PI * 2;
      const radius = 3.4 + (i % 3) * 0.9;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.62;
      const z = (i % 2 === 0 ? 1 : -1) * (0.6 + (i % 4) * 0.3);

      const mat = new THREE.MeshBasicMaterial({ color: cyan });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      nodes.push({
        mesh,
        base: new THREE.Vector3(x, y, z),
        phase: Math.random() * Math.PI * 2,
      });
    }

    // edges: orchestrator to each agent, plus a few agent-to-agent links
    const edges = [];
    for (let i = 1; i < nodes.length; i++) {
      edges.push([0, i]);
    }
    for (let i = 1; i < nodes.length; i++) {
      if (i % 2 === 0) edges.push([i, (i % (nodes.length - 1)) + 1]);
    }

    const lineGroup = new THREE.Group();
    const edgeLines = edges.map(([a, b]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        nodes[a].base,
        nodes[b].base,
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: 0x4fd8c4,
        transparent: true,
        opacity: 0.16,
      });
      const line = new THREE.Line(geo, mat);
      lineGroup.add(line);
      return { line, a, b };
    });
    scene.add(lineGroup);

    // traveling pulses along a subset of edges
    const pulseGeo = new THREE.SphereGeometry(0.045, 8, 8);
    const pulses = edges
      .filter((_, i) => i % 2 === 0)
      .map(([a, b]) => {
        const mat = new THREE.MeshBasicMaterial({
          color: 0xe7e6e2,
          transparent: true,
        });
        const mesh = new THREE.Mesh(pulseGeo, mat);
        scene.add(mesh);
        return { mesh, a, b, t: Math.random(), speed: 0.15 + Math.random() * 0.15 };
      });

    const group = new THREE.Group();
    nodes.forEach((n) => group.add(n.mesh));
    group.add(lineGroup);
    pulses.forEach((p) => group.add(p.mesh));
    group.rotation.x = 0.15;
    scene.add(group);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouse = (e) => {
      const rect = mount.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    window.addEventListener("mousemove", handleMouse);

    let raf;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        nodes.forEach((n, i) => {
          if (i === 0) return; // keep orchestrator anchored
          n.mesh.position.x = n.base.x + Math.sin(t * 0.4 + n.phase) * 0.12;
          n.mesh.position.y = n.base.y + Math.cos(t * 0.35 + n.phase) * 0.12;
        });

        edgeLines.forEach(({ line, a, b }) => {
          const pos = line.geometry.attributes.position;
          pos.setXYZ(0, nodes[a].mesh.position.x, nodes[a].mesh.position.y, nodes[a].mesh.position.z);
          pos.setXYZ(1, nodes[b].mesh.position.x, nodes[b].mesh.position.y, nodes[b].mesh.position.z);
          pos.needsUpdate = true;
        });

        pulses.forEach((p) => {
          p.t += p.speed * 0.016;
          if (p.t > 1) p.t = 0;
          const start = nodes[p.a].mesh.position;
          const end = nodes[p.b].mesh.position;
          p.mesh.position.lerpVectors(start, end, p.t);
          p.mesh.material.opacity = Math.sin(p.t * Math.PI);
        });

        group.rotation.y += (mouseX * 0.3 - group.rotation.y * 0.3) * 0.02 + 0.0006;
        group.rotation.x += ((mouseY * 0.15 + 0.15) - group.rotation.x) * 0.02;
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
      nodeGeo.dispose();
      orchestratorGeo.dispose();
      pulseGeo.dispose();
      edgeLines.forEach(({ line }) => {
        line.geometry.dispose();
        line.material.dispose();
      });
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="agent-graph" aria-hidden="true" />;
}
