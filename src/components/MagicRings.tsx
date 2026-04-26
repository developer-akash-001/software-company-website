import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./MagicRings.css";

type Props = {
  color?: string;
  colorTwo?: string;
  speed?: number;
};

const MagicRings: React.FC<Props> = ({
  color = "#fc42ff",
  colorTwo = "#42fcff",
  speed = 1,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2, 2);

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
        uColorTwo: { value: new THREE.Color(colorTwo) },
      },
      vertexShader: `
        void main() {
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;

        uniform float uTime;
        uniform vec3 uColor;
        uniform vec3 uColorTwo;

        void main() {
          vec2 uv = gl_FragCoord.xy / vec2(800.0, 600.0);
          float t = sin(uTime * 0.5 + uv.x * 10.0) * 0.5 + 0.5;
          vec3 color = mix(uColor, uColorTwo, t);
          gl_FragColor = vec4(color, 0.5);
        }
      `,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let frameId: number;

    const animate = (time: number) => {
      frameId = requestAnimationFrame(animate);
      material.uniforms.uTime.value = time * 0.001 * speed;
      renderer.render(scene, camera);
    };

    animate(0);

    return () => {
      cancelAnimationFrame(frameId);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [color, colorTwo, speed]);

  return <div ref={mountRef} className="magic-rings-container" />;
};

export default MagicRings;