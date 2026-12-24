import { Component, Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import { Cpu, Hand, Play, RotateCcw, Sliders } from 'lucide-react';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const MODES = [
  { id: 'track', label: 'Cursor Track', icon: Hand },
  { id: 'cycle', label: 'Pick & Place', icon: Play },
  { id: 'manual', label: 'Manual IK', icon: Sliders },
  { id: 'home', label: 'Home Pose', icon: RotateCcw },
];

const deg2rad = (d) => (d * Math.PI) / 180;

function getTargetJoints(mode, manualJoints, pointer, t = 0) {
  if (mode === 'track') {
    // Cursor left/right rotates waist left/right; cursor up rises arm, cursor down lowers arm.
    return {
      j1: -45 + pointer.x * 55,
      j2: 22 + pointer.y * 18,
      j3: 42 + pointer.y * 16,
      j4: 24 - pointer.y * 8,
    };
  }
  if (mode === 'cycle') {
    return {
      j1: -45 + Math.sin(t * 1.1) * 52,
      j2: 24 + Math.sin(t * 2.2) * 14,
      j3: 48 + Math.cos(t * 2.2) * 18,
      j4: 25 + Math.sin(t * 1.1) * 15,
    };
  }
  if (mode === 'home') {
    return { j1: -45, j2: 14, j3: 42, j4: 28 };
  }
  return manualJoints;
}

function computeEndEffector(j1, j2, j3, j4) {
  const t1 = deg2rad(j1);
  const t2 = deg2rad(j2);
  const t3 = deg2rad(j3);
  const t4 = deg2rad(j4);
  const l1 = 1.25;
  const l2 = 1.05;
  const l3 = 0.55;
  const r = l1 * Math.sin(t2) + l2 * Math.sin(t2 + t3) + l3 * Math.sin(t2 + t3 + t4);
  const y = 0.55 + l1 * Math.cos(t2) + l2 * Math.cos(t2 + t3) + l3 * Math.cos(t2 + t3 + t4);
  return {
    x: (r * Math.cos(t1)).toFixed(2),
    y: y.toFixed(2),
    z: (-r * Math.sin(t1)).toFixed(2),
  };
}

function ArticulatedArm({ mode, manualJoints, pointer }) {
  const j1Ref = useRef();
  const j2Ref = useRef();
  const j3Ref = useRef();
  const j4Ref = useRef();
  const ringRef = useRef();
  const targetRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const target = getTargetJoints(mode, manualJoints, pointer, t);

    const lerpRate = Math.min(1, delta * 7);
    if (j1Ref.current) {
      j1Ref.current.rotation.y += (deg2rad(target.j1) - j1Ref.current.rotation.y) * lerpRate;
    }
    if (j2Ref.current) {
      j2Ref.current.rotation.z += (-deg2rad(target.j2) - j2Ref.current.rotation.z) * lerpRate;
    }
    if (j3Ref.current) {
      j3Ref.current.rotation.z += (-deg2rad(target.j3) - j3Ref.current.rotation.z) * lerpRate;
    }
    if (j4Ref.current) {
      j4Ref.current.rotation.z += (-deg2rad(target.j4) - j4Ref.current.rotation.z) * lerpRate;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.25;
    }
    if (targetRef.current) {
      targetRef.current.position.y = 0.14 + Math.sin(t * 2) * 0.04;
      targetRef.current.rotation.y = t * 0.7;
    }
  });

  return (
    <group position={[0, -1.15, 0]}>
      {/* Workcell Deck & Telemetry Ring */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[1.9, 2.05, 0.09, 48]} />
        <meshStandardMaterial color="#182232" metalness={0.65} roughness={0.32} />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.052, 0]}>
        <ringGeometry args={[1.52, 1.6, 64]} />
        <meshStandardMaterial color="#4FD1FF" emissive="#4FD1FF" emissiveIntensity={1.35} />
      </mesh>

      {/* Workpiece target marker */}
      <mesh ref={targetRef} position={[1.05, 0.14, 0.75]}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial color="#FF8A3D" emissive="#FF8A3D" emissiveIntensity={0.85} metalness={0.5} roughness={0.25} />
      </mesh>

      {/* Pedestal Base */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.42, 0.52, 0.42, 24]} />
        <meshStandardMaterial color="#1A2433" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Joint 1: Waist Turret */}
      <group ref={j1Ref} position={[0, 0.48, 0]}>
        <mesh>
          <cylinderGeometry args={[0.34, 0.36, 0.22, 24]} />
          <meshStandardMaterial color="#243247" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <torusGeometry args={[0.36, 0.025, 12, 32]} />
          <meshStandardMaterial color="#4FD1FF" emissive="#4FD1FF" emissiveIntensity={1.5} />
        </mesh>

        {/* Joint 2: Shoulder Pivot */}
        <group ref={j2Ref} position={[0, 0.2, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.38, 20]} />
            <meshStandardMaterial color="#0D141D" metalness={0.85} roughness={0.2} />
          </mesh>
          <RoundedBox args={[0.22, 1.25, 0.22]} radius={0.05} position={[0, 0.62, 0]}>
            <meshStandardMaterial color="#DCE6F2" metalness={0.45} roughness={0.28} />
          </RoundedBox>
          <mesh position={[0.12, 0.62, 0]}>
            <boxGeometry args={[0.02, 0.95, 0.05]} />
            <meshStandardMaterial color="#4FD1FF" emissive="#4FD1FF" emissiveIntensity={1.1} />
          </mesh>

          {/* Joint 3: Elbow Pivot */}
          <group ref={j3Ref} position={[0, 1.25, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 0.32, 20]} />
              <meshStandardMaterial color="#1E2B3C" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.16, 0.018, 8, 24]} />
              <meshStandardMaterial color="#FF8A3D" emissive="#FF8A3D" emissiveIntensity={1.3} />
            </mesh>
            <RoundedBox args={[0.17, 1.05, 0.17]} radius={0.04} position={[0, 0.52, 0]}>
              <meshStandardMaterial color="#253447" metalness={0.7} roughness={0.25} />
            </RoundedBox>

            {/* Joint 4: Wrist + Vision End Effector */}
            <group ref={j4Ref} position={[0, 1.05, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 0.22, 16]} />
                <meshStandardMaterial color="#111924" metalness={0.85} roughness={0.2} />
              </mesh>
              <RoundedBox args={[0.12, 0.42, 0.12]} radius={0.03} position={[0, 0.22, 0]}>
                <meshStandardMaterial color="#DCE6F2" metalness={0.5} roughness={0.25} />
              </RoundedBox>
              <mesh position={[-0.07, 0.48, 0]}>
                <boxGeometry args={[0.03, 0.18, 0.07]} />
                <meshStandardMaterial color="#4FD1FF" metalness={0.7} roughness={0.2} />
              </mesh>
              <mesh position={[0.07, 0.48, 0]}>
                <boxGeometry args={[0.03, 0.18, 0.07]} />
                <meshStandardMaterial color="#4FD1FF" metalness={0.7} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.43, 0.07]}>
                <sphereGeometry args={[0.045, 16, 16]} />
                <meshStandardMaterial color="#3FB950" emissive="#3FB950" emissiveIntensity={2} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function RoboticWorkcell3D() {
  const [mode, setMode] = useState('track');
  const [pointer, setPointer] = useState({ x: 0, y: -0.15 });
  const [manualJoints, setManualJoints] = useState({ j1: -45, j2: 22, j3: 46, j4: 26 });

  const displayJoints = useMemo(
    () => getTargetJoints(mode, manualJoints, pointer),
    [mode, manualJoints, pointer]
  );

  const fk = useMemo(
    () => computeEndEffector(displayJoints.j1, displayJoints.j2, displayJoints.j3, displayJoints.j4),
    [displayJoints]
  );

  const handlePointerMove = (e) => {
    if (mode !== 'track') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) });
  };

  return (
    <div
      className="hud-panel"
      onPointerMove={handlePointerMove}
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '1rem',
        background: 'linear-gradient(160deg, rgba(14,20,29,0.92), rgba(7,11,17,0.96))',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.65rem',
          gap: '0.5rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Cpu size={14} color="#4FD1FF" />
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.82rem', fontWeight: 600, color: '#EBF2FA' }}>
            Interactive 3D Robot Arm
          </span>
        </div>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.66rem', color: '#3FB950' }}>
          {mode === 'track' ? 'Following Cursor' : mode === 'cycle' ? 'Auto Demo' : mode === 'manual' ? 'Manual Controls' : 'Home Position'}
        </span>
      </div>

      <div style={{ height: '300px', width: '100%', borderRadius: '8px', overflow: 'hidden', background: '#070B11', border: '1px solid #1C2736', position: 'relative' }}>
        <WebGLErrorBoundary
          fallback={
            <div style={{ height: '100%', display: 'grid', placeItems: 'center', color: '#92A1B5', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', padding: '1rem', textAlign: 'center' }}>
              3D Robot Preview (WebGL unavailable in this browser)
            </div>
          }
        >
          <Suspense
            fallback={
              <div style={{ height: '100%', display: 'grid', placeItems: 'center', color: '#4FD1FF', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem' }}>
                Loading 3D Robot Arm...
              </div>
            }
          >
            <Canvas dpr={[1, 1.5]} camera={{ position: [3.4, 2.5, 3.8], fov: 42 }}>
              <color attach="background" args={['#070B11']} />
              <hemisphereLight args={['#9CC8FF', '#131C2B', 0.75]} />
              <directionalLight position={[4, 6, 4]} intensity={1.6} color="#F2F7FF" />
              <pointLight position={[-3, 3.5, -2]} intensity={1.3} color="#4FD1FF" />
              <pointLight position={[2.2, 1.8, 2.5]} intensity={0.9} color="#FF8A3D" />
              <gridHelper args={[10, 20, '#223147', '#131B28']} position={[0, -1.2, 0]} />
              <ArticulatedArm mode={mode} manualJoints={manualJoints} pointer={pointer} />
              <ContactShadows position={[0, -1.14, 0]} opacity={0.45} scale={6} blur={2} far={3} />
              <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.05} minPolarAngle={0.4} />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>

        <div
          style={{
            position: 'absolute',
            left: '0.65rem',
            bottom: '0.65rem',
            background: 'rgba(7, 11, 17, 0.84)',
            border: '1px solid #253041',
            borderRadius: '6px',
            padding: '0.35rem 0.6rem',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.64rem',
            color: '#92A1B5',
            pointerEvents: 'none',
          }}
        >
          Tip [X:{fk.x} Y:{fk.y} Z:{fk.z}] · Drag to rotate
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.4rem', marginTop: '0.75rem' }}>
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.4rem',
                borderRadius: '6px',
                fontSize: '0.67rem',
                fontFamily: 'JetBrains Mono, monospace',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                border: `1px solid ${active ? '#4FD1FF' : '#253041'}`,
                background: active ? 'rgba(79, 209, 255, 0.12)' : '#0B1018',
                color: active ? '#4FD1FF' : '#92A1B5',
                transition: 'all 0.15s ease',
              }}
            >
              <Icon size={12} />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {mode === 'manual' && (
        <div
          style={{
            marginTop: '0.75rem',
            paddingTop: '0.7rem',
            borderTop: '1px solid #1C2736',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.55rem 0.9rem',
          }}
        >
          {[
            { key: 'j1', label: 'Base Rotation', min: -110, max: 20 },
            { key: 'j2', label: 'Shoulder Lean', min: -15, max: 55 },
            { key: 'j3', label: 'Elbow Reach', min: 10, max: 85 },
            { key: 'j4', label: 'Wrist Angle', min: -45, max: 60 },
          ].map((axis) => (
            <label key={axis.key} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#92A1B5' }}>
                <span>{axis.label}</span>
                <span style={{ color: '#4FD1FF' }}>{manualJoints[axis.key]}°</span>
              </div>
              <input
                type="range"
                min={axis.min}
                max={axis.max}
                value={manualJoints[axis.key]}
                onChange={(e) => setManualJoints((prev) => ({ ...prev, [axis.key]: Number(e.target.value) }))}
                style={{ width: '100%', accentColor: '#4FD1FF', cursor: 'pointer' }}
              />
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
