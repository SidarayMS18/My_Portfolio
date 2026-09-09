'use client';
import { useEffect, useRef } from 'react';
import type * as THREE from 'three';
import { openProject } from './project-events';
const exhibitIds = [
  'repopilot',
  'documind',
  'synthetic-image-detection',
  'smartbin',
];

export default function Space({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const syncRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    pausedRef.current = paused;
    syncRef.current?.();
  }, [paused]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([
      import('three'),
      import('three/addons/postprocessing/EffectComposer.js'),
      import('three/addons/postprocessing/RenderPass.js'),
      import('three/addons/postprocessing/UnrealBloomPass.js'),
      import('three/addons/postprocessing/OutputPass.js'),
    ])
      .then(
        ([
          T,
          { EffectComposer },
          { RenderPass },
          { UnrealBloomPass },
          { OutputPass },
        ]) => {
          if (cancelled) return;
          let renderer: THREE.WebGLRenderer;
          try {
            renderer = new T.WebGLRenderer({
              canvas,
              antialias: true,
              alpha: true,
              powerPreference: 'low-power',
            });
          } catch {
            return;
          }
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
          renderer.setClearColor(0x020409, 1);
          renderer.toneMapping = T.ACESFilmicToneMapping;
          const scene = new T.Scene();
          scene.fog = new T.FogExp2(0x03050b, 0.035);
          const camera = new T.PerspectiveCamera(55, 1, 0.1, 110);
          const composer = new EffectComposer(renderer);
          const renderPass = new RenderPass(scene, camera);
          const bloom = new UnrealBloomPass(
            new T.Vector2(800, 600),
            0.9,
            0.65,
            0.8,
          );
          const output = new OutputPass();
          composer.addPass(renderPass);
          composer.addPass(bloom);
          composer.addPass(output);
          const geometries: THREE.BufferGeometry[] = [],
            materials: THREE.Material[] = [],
            textures: THREE.Texture[] = [];
          const geo = <G extends THREE.BufferGeometry>(g: G) => {
            geometries.push(g);
            return g;
          };
          const mat = <M extends THREE.Material>(m: M) => {
            materials.push(m);
            return m;
          };
          const mesh = (
            g: THREE.BufferGeometry,
            m: THREE.Material,
            parent: THREE.Object3D = scene,
          ) => {
            const o = new T.Mesh(g, m);
            parent.add(o);
            return o;
          };
          scene.add(new T.AmbientLight(0x7e8aee, 1));
          const floor = mesh(
            geo(new T.PlaneGeometry(180, 180)),
            mat(
              new T.MeshStandardMaterial({
                color: 0x050a18,
                metalness: 0.7,
                roughness: 0.28,
              }),
            ),
          );
          floor.rotation.x = -Math.PI / 2;
          floor.position.y = -0.025;
          const grid = new T.GridHelper(160, 100, 0x378fc4, 0x273871);
          scene.add(grid);
          geometries.push(grid.geometry);
          if (Array.isArray(grid.material)) materials.push(...grid.material);
          else materials.push(grid.material);
          const buildings = new T.Group();
          scene.add(buildings);
          const box = geo(new T.BoxGeometry(1, 1, 1));
          const buildingMat = mat(new T.MeshBasicMaterial({ color: 0x060711 }));
          const windows = new T.InstancedMesh(
            geo(new T.PlaneGeometry(0.16, 0.25)),
            mat(
              new T.MeshBasicMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.4,
              }),
            ),
            800,
          );
          scene.add(windows);
          const transform = new T.Object3D();
          let windowIndex = 0;
          for (let side = -1; side <= 1; side += 2) {
            for (let i = 0; i < 12; i++) {
              const x = side * (8 + (i % 3) * 2.8),
                z = -i * 3.5 + 2,
                height = 5 + ((i * 7) % 10);
              const building = mesh(box, buildingMat, buildings);
              building.position.set(x, height / 2, z);
              building.scale.set(2.5, height, 2.3);
              for (let row = 0; row < 11; row++) {
                for (let col = 0; col < 3; col++) {
                  if ((row + col + i) % 3 === 0) continue;
                  transform.position.set(
                    x - 0.75 + col * 0.7,
                    0.5 + row * 0.75,
                    z + 1.16,
                  );
                  transform.updateMatrix();
                  windows.setMatrixAt(windowIndex, transform.matrix);
                  windows.setColorAt(
                    windowIndex,
                    new T.Color([0x4764dc, 0x976388, 0x446f82][(row + i) % 3]),
                  );
                  windowIndex++;
                }
              }
            }
          }
          windows.count = windowIndex;
          const exhibits = new T.Group();
          scene.add(exhibits);
          const screens: THREE.Group[] = [];
          const scans: THREE.Mesh[] = [];
          function screenTexture(
            title: string,
            subtitle: string,
            color: string,
            kind: number,
          ) {
            const c = document.createElement('canvas');
            c.width = 768;
            c.height = 960;
            const ctx = c.getContext('2d')!;
            ctx.fillStyle = '#080d20';
            ctx.fillRect(0, 0, c.width, c.height);
            const gradient = ctx.createLinearGradient(0, 0, 768, 960);
            gradient.addColorStop(0, color + '40');
            gradient.addColorStop(1, '#050a18');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 768, 960);
            ctx.strokeStyle = color + '22';
            ctx.lineWidth = 1;
            for (let i = 0; i < 768; i += 48) {
              ctx.beginPath();
              ctx.moveTo(i, 0);
              ctx.lineTo(i, 960);
              ctx.stroke();
            }
            for (let i = 0; i < 960; i += 48) {
              ctx.beginPath();
              ctx.moveTo(0, i);
              ctx.lineTo(768, i);
              ctx.stroke();
            }
            ctx.fillStyle = color;
            ctx.font = '24px monospace';
            ctx.fillText('PROJECT / 0' + (kind + 1), 50, 80);
            ctx.font = 'bold 56px sans-serif';
            ctx.fillStyle = '#edf5ff';
            ctx.fillText(title, 50, 165);
            ctx.font = '23px monospace';
            ctx.fillStyle = color;
            ctx.fillText(subtitle, 50, 220);
            if (kind === 0) {
              for (let i = 0; i < 9; i++) {
                ctx.fillStyle = i % 3 === 0 ? color : '#71809f';
                ctx.fillRect(
                  70 + (i % 3) * 32,
                  320 + i * 43,
                  140 + ((i * 79) % 330),
                  9,
                );
              }
              ctx.strokeStyle = color;
              ctx.lineWidth = 3;
              ctx.strokeRect(45, 275, 670, 470);
            } else if (kind === 1) {
              for (let i = 0; i < 3; i++) {
                ctx.strokeStyle = color;
                ctx.lineWidth = 3;
                ctx.strokeRect(100 + i * 175, 340 + (i % 2) * 120, 130, 175);
                for (let j = 0; j < 4; j++) {
                  ctx.fillStyle = '#8394b5';
                  ctx.fillRect(
                    120 + i * 175,
                    375 + (i % 2) * 120 + j * 25,
                    85,
                    5,
                  );
                }
              }
              ctx.beginPath();
              ctx.moveTo(165, 570);
              ctx.lineTo(390, 690);
              ctx.lineTo(640, 570);
              ctx.stroke();
            } else {
              for (let i = 0; i < 30; i++) {
                const x = 130 + (i % 6) * 98,
                  y = 340 + Math.floor(i / 6) * 78;
                ctx.fillStyle = i % 3 === 0 ? color : '#344872';
                ctx.beginPath();
                ctx.arc(x, y, 9 + (i % 3) * 6, 0, Math.PI * 2);
                ctx.fill();
                if (i < 24) {
                  ctx.strokeStyle = color + '55';
                  ctx.beginPath();
                  ctx.moveTo(x, y);
                  ctx.lineTo(x + 35, y + 78);
                  ctx.stroke();
                }
              }
            }
            ctx.fillStyle = '#07101bee';
            ctx.fillRect(38, 650, 690, 150);
            ctx.fillStyle = color;
            ctx.font = '22px monospace';
            const details: Record<string, string[]> = {
              RepoPilot: [
                'AST + HYBRID RETRIEVAL',
                'HUMAN REVIEW / DOCKER TESTS',
              ],
              DocuMind: [
                'FAISS + BM25 / AZURE OPENAI',
                'PDF / PPTX / XLSX GENERATION',
              ],
              'Vision AI': [
                '95.0% ACCURACY / 0.9869 AUC',
                '100,000+ IMAGES / PYTORCH',
              ],
              SmartBin: ['WET / DRY / METALLIC', 'ARDUINO / SENSORS / SERVOS'],
            };
            (details[title] ?? []).forEach((line, i) =>
              ctx.fillText(line, 55, 700 + i * 44),
            );
            ctx.fillStyle = color;
            ctx.fillRect(50, 824, 60, 5);
            ctx.font = '22px monospace';
            ctx.fillText('OPEN CASE STUDY  >', 50, 890);
            const texture = new T.CanvasTexture(c);
            texture.colorSpace = T.SRGBColorSpace;
            textures.push(texture);
            return texture;
          }
          const specs = [
            {
              x: 5,
              z: 1,
              color: '#ffbd62',
              title: 'RepoPilot',
              sub: 'AGENTIC SOFTWARE',
              kind: 0,
            },
            {
              x: -3.7,
              z: -2,
              color: '#79ccff',
              title: 'DocuMind',
              sub: 'DOCUMENT INTELLIGENCE',
              kind: 1,
            },
            {
              x: 0.3,
              z: -7,
              color: '#59ffd4',
              title: 'Vision AI',
              sub: 'SYNTHETIC IMAGE DETECTION',
              kind: 2,
            },
            {
              x: -8,
              z: -11,
              color: '#b589ff',
              title: 'SmartBin',
              sub: 'CONNECTED SYSTEMS',
              kind: 1,
            },
          ];
          specs.forEach((s, index) => {
            const group = new T.Group();
            group.userData.projectId = exhibitIds[index];
            group.position.set(s.x, 0, s.z);
            group.rotation.y = -s.x * 0.025;
            exhibits.add(group);
            screens.push(group);
            const body = mesh(
              box,
              mat(
                new T.MeshStandardMaterial({
                  color: 0x080b18,
                  metalness: 0.6,
                  roughness: 0.32,
                }),
              ),
              group,
            );
            body.position.y = 1.85;
            body.scale.set(2.15, 3.7, 0.5);
            const lightColor = new T.Color(s.color).multiplyScalar(3);
            const glow = mat(new T.MeshBasicMaterial({ color: lightColor }));
            for (const x of [-1.1, 1.1]) {
              const bar = mesh(box, glow, group);
              bar.position.set(x, 1.9, 0.31);
              bar.scale.set(0.04, 3.85, 0.04);
            }
            for (const y of [0.03, 3.8]) {
              const bar = mesh(box, glow, group);
              bar.position.set(0, y, 0.31);
              bar.scale.set(2.24, 0.035, 0.04);
            }
            const signCanvas = document.createElement('canvas');
            signCanvas.width = 768;
            signCanvas.height = 128;
            const signContext = signCanvas.getContext('2d')!;
            signContext.clearRect(0, 0, 768, 128);
            signContext.font = 'bold 70px monospace';
            signContext.textAlign = 'center';
            signContext.fillStyle = s.color;
            signContext.fillText(s.title.toUpperCase(), 384, 88);
            const signTexture = new T.CanvasTexture(signCanvas);
            signTexture.colorSpace = T.SRGBColorSpace;
            textures.push(signTexture);
            const sign = mesh(
              geo(new T.PlaneGeometry(2.65, 0.44)),
              mat(
                new T.MeshBasicMaterial({
                  map: signTexture,
                  transparent: true,
                  color: new T.Color(2, 2, 2),
                  depthWrite: false,
                }),
              ),
              group,
            );
            sign.position.set(0, 4.22, 0.25);
            const texture = screenTexture(s.title, s.sub, s.color, s.kind);
            const panel = mesh(
              geo(new T.PlaneGeometry(1.98, 2.5)),
              mat(new T.MeshBasicMaterial({ map: texture })),
              group,
            );
            panel.position.set(0, 2.26, 0.265);
            const scan = mesh(
              geo(new T.PlaneGeometry(1.95, 0.025)),
              mat(
                new T.MeshBasicMaterial({
                  color: s.color,
                  transparent: true,
                  opacity: 0.32,
                  depthWrite: false,
                  blending: T.AdditiveBlending,
                }),
              ),
              group,
            );
            scan.position.set(0, 2.3, 0.29);
            scans.push(scan);
            const strip = mesh(box, glow, group);
            strip.position.set(0.2, 0.62, 0.29);
            strip.scale.set(0.035, 0.23, 0.03);
            for (let i = 0; i < 3; i++) {
              const button = mesh(
                geo(new T.SphereGeometry(0.048, 10, 8)),
                glow,
                group,
              );
              button.position.set(0.4 + i * 0.19, 0.95, 0.32);
            }
            const reflected = mesh(
              geo(new T.PlaneGeometry(2.1, 3.8)),
              mat(
                new T.MeshBasicMaterial({
                  map: texture,
                  transparent: true,
                  opacity: 0.13,
                  depthWrite: false,
                }),
              ),
              group,
            );
            reflected.rotation.x = -Math.PI / 2;
            reflected.position.set(0, 0.007, 2.22);
            const lamp = new T.PointLight(s.color, 7, 9, 2);
            lamp.position.set(0, 2, 1.4);
            group.add(lamp);
            const pole = mesh(box, glow, group);
            pole.position.set(index % 2 ? -1.45 : 1.5, 3.7, -0.5);
            pole.scale.set(0.07, 5.5, 0.07);
          });
          const particlePositions = new Float32Array(350 * 3);
          for (let i = 0; i < 350; i++) {
            particlePositions[i * 3] = Math.sin(i * 93.1) * 25;
            particlePositions[i * 3 + 1] = 1 + ((i * 31) % 150) / 10;
            particlePositions[i * 3 + 2] = -((i * 17) % 65);
          }
          const particles = new T.Points(
            geo(
              new T.BufferGeometry().setAttribute(
                'position',
                new T.BufferAttribute(particlePositions, 3),
              ),
            ),
            mat(
              new T.PointsMaterial({
                color: 0x86bfff,
                size: 0.028,
                transparent: true,
                opacity: 0.65,
              }),
            ),
          );
          scene.add(particles);
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
          let frame = 0,
            last = 0,
            time = 0,
            lost = false;
          const pointer = { x: 0, y: 0 };
          let mobile = false;
          const route: {
            scroll: number;
            position: THREE.Vector3;
            look: THREE.Vector3;
          }[] = [];
          const currentPosition = new T.Vector3(0, 3.15, 12),
            currentLook = new T.Vector3(0, 3, -10);
          let scrollTarget = window.scrollY;
          const buildRoute = () => {
            route.length = 0;
            route.push({
              scroll: 0,
              position: new T.Vector3(0, 3.15, mobile ? 18 : 12),
              look: new T.Vector3(0, 3, -10),
            });
            document
              .querySelectorAll('[data-gallery-chapter]')
              .forEach((element, index) => {
                const rect = element.getBoundingClientRect();
                const spec = specs[index];
                const side = index % 2 === 0 ? 1 : -1;
                const center = spec.x - (mobile ? 0 : side * 2.35);
                route.push({
                  scroll:
                    rect.top +
                    window.scrollY +
                    rect.height / 2 -
                    window.innerHeight / 2,
                  position: new T.Vector3(
                    center,
                    mobile ? 3.8 : 2.55,
                    spec.z + (mobile ? 11 : 8),
                  ),
                  look: new T.Vector3(center, mobile ? 1.3 : 2.1, spec.z),
                });
              });
            const end = document
              .querySelector('#disciplines')
              ?.getBoundingClientRect();
            if (end)
              route.push({
                scroll: end.top + window.scrollY,
                position: new T.Vector3(-3, 4, 8),
                look: new T.Vector3(-2, 2, -8),
              });
          };
          const draw = () => {
            let segment = 0;
            const position = reduced.matches ? 0 : scrollTarget;
            while (
              segment < route.length - 2 &&
              position > route[segment + 1].scroll
            )
              segment++;
            const a = route[segment],
              b = route[Math.min(segment + 1, route.length - 1)];
            if (a && b && !pausedRef.current) {
              let fraction = T.MathUtils.clamp(
                (position - a.scroll) / Math.max(1, b.scroll - a.scroll),
                0,
                1,
              );
              fraction = fraction * fraction * (3 - 2 * fraction);
              const targetPosition = a.position
                  .clone()
                  .lerp(b.position, fraction),
                targetLook = a.look.clone().lerp(b.look, fraction);
              const ease = pausedRef.current || reduced.matches ? 1 : 0.075;
              currentPosition.lerp(targetPosition, ease);
              currentLook.lerp(targetLook, ease);
            }
            camera.position.copy(currentPosition);
            if (!reduced.matches && !pausedRef.current) {
              camera.position.x += pointer.x * 0.24;
              camera.position.y += pointer.y * 0.1;
            }
            camera.lookAt(currentLook);
            composer.render();
          };
          const active = () =>
            !pausedRef.current && !reduced.matches && !document.hidden && !lost;
          const tick = (now: number) => {
            time += Math.min((now - last) / 1000, 0.04);
            last = now;
            particles.rotation.y = Math.sin(time * 0.05) * 0.025;
            exhibits.position.y = Math.sin(time * 0.25) * 0.035;
            scans.forEach((scan, i) => {
              scan.position.y = 1.04 + ((time * 0.27 + i * 0.51) % 2.4);
            });

            draw();
            if (active()) frame = requestAnimationFrame(tick);
          };
          const sync = () => {
            cancelAnimationFrame(frame);
            if (lost) return;
            if (!pausedRef.current) scrollTarget = window.scrollY;
            draw();
            if (active()) {
              last = performance.now();
              frame = requestAnimationFrame(tick);
            }
          };
          const resize = () => {
            const w = canvas.clientWidth,
              h = canvas.clientHeight;
            if (!w || !h) return;
            mobile = w < 720;
            renderer.setSize(w, h, false);
            composer.setSize(w, h);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            buildRoute();
            sync();
          };
          const move = (e: PointerEvent) => {
            if (!active()) return;
            pointer.x = e.clientX / window.innerWidth - 0.5;
            pointer.y = e.clientY / window.innerHeight - 0.5;
          };
          const raycaster = new T.Raycaster();
          const hitPointer = new T.Vector2();
          let downX = 0,
            downY = 0;
          const down = (event: PointerEvent) => {
            downX = event.clientX;
            downY = event.clientY;
          };
          const hitTest = (event: PointerEvent) => {
            if (
              lost ||
              Math.hypot(event.clientX - downX, event.clientY - downY) > 8
            )
              return;
            const target = event.target;
            if (
              !(target instanceof Element) ||
              target.closest(
                'a,button,input,textarea,summary,[role=dialog],.case-layer,.case-card,.skill-category,.role-card,h1,h2,h3,p,li,.topbar,.scene-project-nav',
              )
            )
              return;
            if (document.querySelector('[role="dialog"]:not([hidden])')) return;
            const bounds = canvas.getBoundingClientRect();
            hitPointer.set(
              ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
              (-(event.clientY - bounds.top) / bounds.height) * 2 + 1,
            );
            raycaster.setFromCamera(hitPointer, camera);
            const hit = raycaster.intersectObjects(screens, true)[0];
            if (!hit) return;
            let object: THREE.Object3D | null = hit.object;
            while (object && !object.userData.projectId) object = object.parent;
            if (object) {
              const id = object.userData.projectId as string;
              openProject(id, document.getElementById('scene-open-' + id));
            }
          };
          const onLost = (e: Event) => {
            e.preventDefault();
            lost = true;
            cancelAnimationFrame(frame);
            canvas.style.opacity = '0';
          };
          const onRestored = () => {
            lost = false;
            canvas.style.opacity = '1';
            resize();
          };
          const observer = new ResizeObserver(resize);
          observer.observe(canvas);
          const onScroll = () => {
            scrollTarget = window.scrollY;
            if (!active() && !lost) draw();
          };
          window.addEventListener('pointerdown', down, { passive: true });
          window.addEventListener('pointerup', hitTest);
          window.addEventListener('scroll', onScroll, { passive: true });
          window.addEventListener('pointermove', move, { passive: true });
          document.addEventListener('visibilitychange', sync);
          reduced.addEventListener('change', sync);
          canvas.addEventListener('webglcontextlost', onLost);
          canvas.addEventListener('webglcontextrestored', onRestored);
          syncRef.current = sync;
          resize();
          document.fonts.ready.then(() => {
            if (!cancelled) resize();
          });
          cleanup = () => {
            cancelAnimationFrame(frame);
            syncRef.current = null;
            observer.disconnect();
            window.removeEventListener('pointerdown', down);
            window.removeEventListener('pointerup', hitTest);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('pointermove', move);
            document.removeEventListener('visibilitychange', sync);
            reduced.removeEventListener('change', sync);
            canvas.removeEventListener('webglcontextlost', onLost);
            canvas.removeEventListener('webglcontextrestored', onRestored);
            geometries.forEach((g) => g.dispose());
            materials.forEach((m) => m.dispose());
            textures.forEach((t) => t.dispose());
            bloom.dispose();
            output.dispose();
            renderPass.dispose();
            composer.dispose();
            renderer.dispose();
          };
        },
      )
      .catch(() => {});
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
  return (
    <canvas className="space-background" ref={canvasRef} aria-hidden="true" />
  );
}
