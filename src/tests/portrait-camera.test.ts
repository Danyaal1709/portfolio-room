import { PerspectiveCamera, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { portraitCameraPresets, seatedCameraPreset, type CameraPreset } from '../features/navigation/presets'
import { roomLayout, roomSize } from '../scene/room/layout'

function cameraFor(preset: CameraPreset, width: number, height: number) {
  const camera = new PerspectiveCamera(preset.fov, width / height, 0.1, 150)
  camera.position.set(...preset.position)
  camera.lookAt(...preset.target)
  camera.updateMatrixWorld()
  return camera
}

describe.each([[375, 812], [390, 844], [430, 932]])('portrait camera at %i × %i', (width, height) => {
  it('frames the accent wall and desk from inside the room at standing height', () => {
    const preset = portraitCameraPresets.overview
    const camera = cameraFor(preset, width, height)
    const [x, y, z] = preset.position
    expect(Math.abs(x)).toBeLessThan(roomSize.width / 2)
    expect(Math.abs(z)).toBeLessThan(roomSize.depth / 2)
    expect(y).toBeGreaterThan(2)
    expect(y).toBeLessThan(3)

    for (const point of [roomLayout.windows[1], [4.3, 1.9, -1.55], [-0.4, 1.05, 1.35]] as const) {
      const { x, y } = new Vector3(...point).project(camera)
      expect(Math.abs(x)).toBeLessThan(1)
      expect(Math.abs(y)).toBeLessThan(0.45)
    }
  })

  it('centers the physical devices with their bezels inside the viewport', () => {
    const tv = portraitCameraPresets.tv
    const computer = seatedCameraPreset(width / height, true)
    for (const [preset, halfBezel] of [[tv, 1.35], [computer, 0.825]] as const) {
      const camera = cameraFor(preset, width, height)
      const center = new Vector3(...preset.target).project(camera)
      expect(Math.abs(center.x)).toBeLessThan(0.05)
      expect(Math.abs(center.y)).toBeLessThan(0.05)
      const [, y, z] = preset.target
      const front = preset === tv ? -4.73 : 4.71
      const edge = new Vector3(front, y, z + halfBezel).project(camera)
      expect(Math.abs(edge.x)).toBeGreaterThan(0.88)
      expect(Math.abs(edge.x)).toBeLessThan(0.99)
    }
  })
})
