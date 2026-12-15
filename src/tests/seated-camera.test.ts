import { Euler, PerspectiveCamera, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { seatedCameraPreset } from '../features/navigation/presets'
import { deskMonitor, roomLayout } from '../scene/room/layout'

describe('seated computer framing', () => {
  it.each([[1440, 900], [1024, 768]])('fits and centers the physical bezel at %i × %i', (width, height) => {
    const aspect = width / height
    const preset = seatedCameraPreset(aspect)
    const camera = new PerspectiveCamera(preset.fov, aspect, 0.1, 150)
    camera.position.set(...preset.position)
    camera.lookAt(...preset.target)
    camera.updateMatrixWorld()

    const rotation = new Euler(...roomLayout.desk.rotation)
    const origin = new Vector3(...roomLayout.desk.position)
    const [frameWidth, frameHeight, frameDepth] = deskMonitor.bezelSize
    const bezelCenter = new Vector3(...deskMonitor.bezelPosition)
    const corners = [-1, 1].flatMap((side) => [-1, 1].map((edge) => (
      new Vector3(side * frameWidth / 2, edge * frameHeight / 2, frameDepth / 2)
        .add(bezelCenter).applyEuler(rotation).add(origin).project(camera)
    )))

    expect(corners.every(({ x, y, z }) => Math.abs(x) < 0.95 && Math.abs(y) < 0.95 && Math.abs(z) < 1)).toBe(true)
    const left = Math.min(...corners.map(({ x }) => x))
    const right = Math.max(...corners.map(({ x }) => x))
    expect((right - left) / 2).toBeGreaterThan(0.7)
    expect(Math.abs(right + left) / 2).toBeLessThan(0.05)
  })
})
