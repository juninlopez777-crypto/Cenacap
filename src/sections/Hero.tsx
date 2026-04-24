import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ChevronDown } from 'lucide-react';

const heroImages = [
  '/images/hero-1.jpg',
  '/images/hero-2.jpg',
  '/images/hero-3.jpg',
  '/images/hero-4.jpg',
  '/images/hero-5.jpg',
  '/images/hero-6.jpg',
];

const vertexShader = `
  attribute vec3 uPosition;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position + uPosition, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  uniform sampler2D u_texture;
  uniform vec2 u_uvScale;
  uniform float u_rgbShift;
  uniform vec2 u_textureFactor;
  varying vec2 vUv;

  void main() {
    vec2 uv = (vUv - 0.5) * u_uvScale + 0.5;
    uv -= u_textureFactor * 0.5;
    uv /= u_textureFactor * 0.5;

    float offset = clamp(uv.x / (u_textureFactor.x / u_textureFactor.y) + 0.5, 0.0, 1.0);
    float shift = u_rgbShift * 0.01;

    vec4 r = texture2D(u_texture, uv + vec2(0.0, offset * shift));
    vec4 g = texture2D(u_texture, uv - vec2(0.0, offset * (shift * 5.0)));
    vec4 b = texture2D(u_texture, uv + vec2(0.0, offset * shift));

    gl_FragColor = vec4(r.r, g.g, b.b, 1.0);
  }
`;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(0);
  const oldScrollRef = useRef(0);
  const speedRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    const camera = new THREE.PerspectiveCamera(
      2 * Math.atan(canvas.clientHeight / 2 / 2) * (180 / Math.PI),
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 2);

    const scene = new THREE.Scene();

    const textureLoader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = [];
    let loadedCount = 0;

    const imageCount = heroImages.length;
    const imageWidth = 1.6;
    const imageHeight = 1.0;
    const totalWidth = imageWidth * imageCount;

    const meshes: THREE.Mesh[] = [];

    const geometry = new THREE.PlaneGeometry(1, 1, 1, 1);

    heroImages.forEach((src, i) => {
      textureLoader.load(src, (texture) => {
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        textures[i] = texture;
        loadedCount++;

        const material = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms: {
            u_texture: { value: texture },
            u_uvScale: { value: new THREE.Vector2(1, 1) },
            u_rgbShift: { value: 0 },
            u_textureFactor: { value: new THREE.Vector2(1, 1) },
          },
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(i * imageWidth, 0, 0);
        mesh.scale.set(imageWidth, imageHeight, 1);
        scene.add(mesh);
        meshes.push(mesh);

        // Set texture factor based on image aspect ratio
        const imgAspect = texture.image ? texture.image.width / texture.image.height : 1.5;
        const meshAspect = imageWidth / imageHeight;
        let factorX = 1;
        let factorY = 1;
        if (imgAspect > meshAspect) {
          factorY = meshAspect / imgAspect;
        } else {
          factorX = imgAspect / meshAspect;
        }
        material.uniforms.u_textureFactor.value.set(factorX, factorY);
      });
    });

    const handleScroll = () => {
      scrollRef.current = window.scrollY * 0.002;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      oldScrollRef.current += (scrollRef.current - oldScrollRef.current) * 0.1;
      speedRef.current = (scrollRef.current - oldScrollRef.current) * 0.5;

      meshes.forEach((mesh, i) => {
        const material = mesh.material as THREE.ShaderMaterial;
        let x = i * imageWidth + ((scrollRef.current + speedRef.current) % totalWidth);

        if (x > totalWidth / 2) {
          x -= totalWidth;
        } else if (x < -totalWidth / 2) {
          x += totalWidth;
        }

        mesh.position.x = x;
        material.uniforms.u_rgbShift.value = Math.abs(speedRef.current) * 3;
      });

      renderer.render(scene, camera);
    };

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const width = canvas.parentElement.clientWidth;
      const height = canvas.parentElement.clientHeight;
      renderer.setSize(width, height);
      camera.fov = 2 * Math.atan(height / 2 / 2) * (180 / Math.PI);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      renderer.dispose();
      geometry.dispose();
      meshes.forEach(m => {
        const mat = m.material as THREE.ShaderMaterial;
        mat.dispose();
      });
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen bg-white overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-[8vw] pt-24 lg:pt-0 pb-12 lg:pb-0 z-10">
          <div className="max-w-xl">
            <h1 className="font-display font-bold text-cenacap-dark leading-[1.1]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Capacítate para el futuro
            </h1>
            <h2 className="font-display font-bold text-cenacap-green leading-[1.1] mt-1" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              con CENACAP
            </h2>
            <p className="mt-6 text-lg text-cenacap-text-secondary leading-relaxed max-w-md">
              Formación técnica accesible, práctica y orientada al trabajo. Cursos de Técnico Medio, Técnico Superior y capacitaciones especializadas en Bolivia.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#cursos"
                onClick={(e) => handleNavClick(e, '#cursos')}
                className="inline-flex items-center px-6 py-3 bg-cenacap-green text-white font-medium rounded-lg hover:bg-cenacap-green-dark transition-colors duration-200"
              >
                Ver cursos
              </a>
              <a
                href="#inscripciones"
                onClick={(e) => handleNavClick(e, '#inscripciones')}
                className="inline-flex items-center px-6 py-3 bg-white text-cenacap-green font-medium rounded-lg border-2 border-cenacap-green hover:bg-cenacap-green hover:text-white transition-colors duration-200"
              >
                Inscribirse
              </a>
            </div>
          </div>
        </div>

        {/* Right WebGL Carousel */}
        <div className="relative w-full lg:w-[45%] h-[50vh] lg:h-auto lg:min-h-screen">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ display: 'block' }}
          />
          {/* Fallback gradient overlay for smooth blending */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 hidden lg:block" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float hidden lg:flex flex-col items-center gap-2">
        <span className="text-xs text-cenacap-text-secondary font-medium">Desplázate</span>
        <ChevronDown className="w-5 h-5 text-cenacap-green" />
      </div>
    </section>
  );
}
