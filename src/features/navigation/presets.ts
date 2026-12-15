import { Euler, MathUtils, Vector3 } from 'three'
import type { ObjectViewpoint } from '../../content/personalObjects'
import { deskChairPosition, deskMonitor, objectPositions, roomLayout } from '../../scene/room/layout'
import type { RoomViewpoint } from './state'

export interface CameraPreset {
  position: [number, number, number]
  target: [number, number, number]
  fov: number
  screenOffset?: number
}

export const portraitCameraPresets: typeof cameraPresets = {
  overview: { position: [-4.5, 2.52, 4.92], target: [2.4, 1.75, -4.65], fov: 78 },
  tv: { position: [-1.17, 1.83, 1.35], target: [-4.71, 1.73, 1.35], fov: 82 },
  desk: { position: [1.5, 2.65, -0.65], target: [4.52, 1.7, -1.55], fov: 66 },
}

export const cameraPresets: Record<Exclude<RoomViewpoint, 'seated'>, CameraPreset> = {
  overview: {
    position: [-1.85, 2.65, 7.45],
    target: [-1.50, 1.52, -3.2],
    fov: 64,
  },
  tv: { position: [-1.6, 2.8, 2.45], target: [-4.85, 1.95, 1.35], fov: 51 },
  desk: { position: [1.2, 2.85, 0.2], target: [4.5, 1.75, -1.55], fov: 48 },
}

function objectCamera(
  object: ObjectViewpoint,
  furniture: 'tv' | 'desk',
  eyeOffset: CameraPreset['position'],
  targetHeight: number,
  fov: number,
): CameraPreset {
  const { position, rotation } = roomLayout[furniture]
  const offset = new Vector3(...objectPositions[object])
  const toWorld = (point: Vector3) => point.add(offset).applyEuler(new Euler(...rotation)).add(new Vector3(...position)).toArray()
  return {
    position: toWorld(new Vector3(...eyeOffset)),
    target: toWorld(new Vector3(0, targetHeight, 0)),
    fov,
    screenOffset: furniture === 'desk' ? -.19 : .19,
  }
}

export const objectCameraPresets = {
  golf: objectCamera('golf', 'tv', [0, .17, 1.95], .17, 41),
  gaming: objectCamera('gaming', 'tv', [0, .15, 1.46], .15, 39),
  cloud: objectCamera('cloud', 'desk', [.33, .36, 1.27], .22, 40),
} satisfies Record<ObjectViewpoint, CameraPreset>

const deskRotation = new Euler(...roomLayout.desk.rotation)
const deskOrigin = new Vector3(...roomLayout.desk.position)
const monitorTarget = new Vector3(...deskMonitor.screenPosition).applyEuler(deskRotation).add(deskOrigin)
export function seatedCameraPreset(aspect: number, portrait = false): CameraPreset {
  const seatedFov = portrait ? 76 : 56
  const [seatX, , seatDepth] = deskChairPosition
  const bezelFront = deskMonitor.bezelPosition[2] + deskMonitor.bezelSize[2] / 2
  const halfFrustumWidth = Math.tan(MathUtils.degToRad(seatedFov / 2)) * aspect
  const frameWidth = portrait ? 0.96 : 0.85
  const fitDepth = bezelFront + deskMonitor.bezelSize[0] / (2 * halfFrustumWidth * frameWidth)
  // Keep the eye on the chair line and back it up only when the bezel needs more room.
  const eye = new Vector3(portrait ? 0 : seatX - 0.07, portrait ? 2.1 : 2.14, Math.max(seatDepth + 0.16, fitDepth))
  return {
    position: eye.applyEuler(deskRotation).add(deskOrigin).toArray(),
    target: monitorTarget.toArray(),
    fov: seatedFov,
  }
}
