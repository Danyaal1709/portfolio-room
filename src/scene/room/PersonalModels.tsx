import { RoundedBox } from '@react-three/drei'
import { DoubleSide, ExtrudeGeometry, Shape } from 'three'
import { FootballModel } from './FootballModel'

export { FootballModel }

const bodyColor = '#d7e1dc'
const rubber = '#202a30'

function outline(points: [number, number][]) {
  const shape = new Shape()
  points.forEach(([x, y], i) => { if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y) })
  shape.closePath()
  return shape
}

const golfBody = new ExtrudeGeometry(
  outline([[-.45, .076], [-.46, .14], [-.41, .18], [-.23, .202], [-.115, .296], [.19, .302], [.34, .276], [.422, .189], [.435, .097], [.39, .074]]),
  { depth: .28, bevelThickness: .018, bevelSize: .018, bevelSegments: 1, steps: 1 },
)
const golfGlass = outline([[-.184, .207], [-.093, .282], [.17, .286], [.281, .264], [.339, .211]])

export function GolfModel() {
  return (
    <>
      <mesh position={[0, 0, -.14]} geometry={golfBody} castShadow>
        <meshStandardMaterial color={bodyColor} metalness={.2} roughness={.48} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0, side * .161]}>
          <mesh>
            <shapeGeometry args={[golfGlass]} />
            <meshStandardMaterial color="#1e383f" side={DoubleSide} />
          </mesh>
          <mesh position={[.08, .246, 0]}>
            <boxGeometry args={[.023, .074, .008]} />
            <meshStandardMaterial color={rubber} />
          </mesh>
          {[-.278, .266].map((x) => (
            <group key={x} position={[x, .087, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[.087, .087, .067, 12]} />
                <meshStandardMaterial color={rubber} />
              </mesh>
              <mesh position={[0, side * .039, 0]}>
                <cylinderGeometry args={[.053, .053, .013, 8]} />
                <meshStandardMaterial color="#aebdc1" metalness={.55} roughness={.4} />
              </mesh>
            </group>
          ))}
          <mesh position={[-.42, .164, 0]}>
            <boxGeometry args={[.06, .016, .016]} />
            <meshStandardMaterial color="#ecfbff" emissive="#a3d8e9" emissiveIntensity={.42} />
          </mesh>
          <mesh position={[.405, .176, 0]}>
            <boxGeometry args={[.049, .022, .017]} />
            <meshStandardMaterial color="#c8444f" emissive="#7d0f18" emissiveIntensity={.35} />
          </mesh>
        </group>
      ))}
      <mesh position={[-.462, .11, 0]}><boxGeometry args={[.04, .058, .287]} /><meshStandardMaterial color={rubber} /></mesh>
      <mesh position={[-.468, .144, 0]}><boxGeometry args={[.025, .009, .28]} /><meshStandardMaterial color="#dd4552" /></mesh>
      <mesh position={[.332, .287, 0]}><boxGeometry args={[.11, .018, .308]} /><meshStandardMaterial color={rubber} /></mesh>
    </>
  )
}

export function SwitchModel() {
  return (
    <>
      <RoundedBox position={[0, .145, 0]} args={[.45, .282, .073]} radius={.018} smoothness={2} castShadow>
        <meshStandardMaterial color="#252e39" />
      </RoundedBox>
      <RoundedBox position={[0, .145, .039]} args={[.382, .216, .013]} radius={.012} smoothness={2}>
        <meshStandardMaterial color="#305963" roughness={.34} />
      </RoundedBox>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * .275, .145, 0]}>
          <RoundedBox args={[.116, .282, .077]} radius={.03} smoothness={2} castShadow>
            <meshStandardMaterial color={side < 0 ? '#31b7d9' : '#f56b64'} />
          </RoundedBox>
          <mesh position={[0, side < 0 ? .051 : -.049, .047]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[.026, .026, .022, 10]} />
            <meshStandardMaterial color="#273546" />
          </mesh>
          <mesh position={[0, side < 0 ? -.052 : .052, .044]}>
            <boxGeometry args={[.037, .033, .012]} />
            <meshStandardMaterial color="#273546" />
          </mesh>
        </group>
      ))}
    </>
  )
}

export function ServerModel() {
  return (
    <>
      <RoundedBox args={[.35, .46, .242]} position={[0, .23, 0]} radius={.026} smoothness={2} castShadow>
        <meshStandardMaterial color="#253a43" metalness={.2} roughness={.53} />
      </RoundedBox>
      {[.09, .18, .27, .36].map((y) => (
        <group key={y} position={[0, y, .122]}>
          <mesh><boxGeometry args={[.291, .051, .022]} /><meshStandardMaterial color="#567779" /></mesh>
          <mesh position={[-.044, 0, .014]}><boxGeometry args={[.125, .012, .008]} /><meshStandardMaterial color="#22353e" /></mesh>
          <mesh position={[.103, 0, .015]}>
            <boxGeometry args={[.025, .018, .009]} />
            <meshStandardMaterial color="#9ff4d7" emissive="#52d9b8" emissiveIntensity={.75} />
          </mesh>
        </group>
      ))}
    </>
  )
}
