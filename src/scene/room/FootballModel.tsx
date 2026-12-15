import { BufferGeometry, Color, Float32BufferAttribute, IcosahedronGeometry, Vector3 } from 'three'

const radius = .24

// Truncate the icosahedron vertices to make twelve pentagons and twenty hexagons.
function makeBallGeometry() {
  const source = new IcosahedronGeometry(1, 0)
  const vertices = source.getAttribute('position')
  const corners = new Map<string, { normal: Vector3; points: Map<string, Vector3> }>()
  const panels: { points: Vector3[]; dark: boolean }[] = []
  const keyOf = (v: Vector3) => v.toArray().map((n) => Math.round(n * 1e4)).join(',')

  for (let i = 0; i < vertices.count; i += 3) {
    const face = [0, 1, 2].map((j) => new Vector3().fromBufferAttribute(vertices, i + j))
    const hexagon = face.flatMap((vertex, index) => {
      const points = [face[(index + 2) % 3], face[(index + 1) % 3]]
        .map((neighbor) => vertex.clone().lerp(neighbor, 1 / 3).normalize().multiplyScalar(radius))
      const key = keyOf(vertex)
      const corner = corners.get(key) ?? { normal: vertex.clone().normalize(), points: new Map<string, Vector3>() }
      for (const point of points) corner.points.set(keyOf(point), point)
      corners.set(key, corner)
      return points
    })
    panels.push({ points: hexagon, dark: false })
  }
  source.dispose()

  for (const { normal, points } of corners.values()) {
    const tangent = new Vector3(1, 0, 0).cross(normal).normalize()
    const bitangent = normal.clone().cross(tangent)
    const angle = (point: Vector3) => Math.atan2(point.dot(bitangent), point.dot(tangent))
    panels.push({ points: [...points.values()].sort((a, b) => angle(a) - angle(b)), dark: true })
  }

  const positions: number[] = []
  const colors: number[] = []
  const seam = new Color('#79817b')
  function triangle(a: Vector3, b: Vector3, c: Vector3, color: Color) {
    positions.push(...a.toArray(), ...b.toArray(), ...c.toArray())
    for (let i = 0; i < 3; i += 1) colors.push(color.r, color.g, color.b)
  }

  for (const { points, dark } of panels) {
    const center = points.reduce((sum, point) => sum.add(point), new Vector3()).divideScalar(points.length)
    const inset = points.map((point) => point.clone().lerp(center, .045))
    const color = new Color(dark ? '#263440' : '#f2eee0')
    for (let i = 0; i < points.length; i += 1) {
      const next = (i + 1) % points.length
      triangle(center, inset[i], inset[next], color)
      triangle(inset[i], points[i], points[next], seam)
      triangle(inset[i], points[next], inset[next], seam)
    }
  }

  const output = new BufferGeometry()
  output.setAttribute('position', new Float32BufferAttribute(positions, 3))
  output.setAttribute('color', new Float32BufferAttribute(colors, 3))
  output.computeVertexNormals()
  return output
}

const ballGeometry = makeBallGeometry()

export function FootballModel() {
  return (
    <mesh geometry={ballGeometry} rotation={[.24, .38, .25]} castShadow>
      <meshStandardMaterial vertexColors roughness={.79} />
    </mesh>
  )
}
