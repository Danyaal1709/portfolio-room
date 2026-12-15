import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { MathUtils, PerspectiveCamera, Vector3 } from 'three'
import { isObjectViewpoint } from '../content/personalObjects'
import { useNavigation } from '../features/navigation/NavigationContext'
import { cameraPresets, objectCameraPresets, portraitCameraPresets, seatedCameraPreset, type CameraPreset } from '../features/navigation/presets'

export function CameraRig({ reducedMotion, portrait }: { reducedMotion: boolean; portrait: boolean }) {
  const camera = useThree((state) => state.camera as PerspectiveCamera)
  const { state, dispatch } = useNavigation()
  const lookAt = useRef(new Vector3(...(portrait ? portraitCameraPresets : cameraPresets).overview.target))
  const screenOffset = useRef(0)
  useFrame(({ size, frameloop }, delta) => {
    const { destination, phase, panel } = state
    const aspect = size.width / size.height
    if (!Number.isFinite(aspect) || aspect <= 0) return
    const seated = destination === 'seated'
    const objectView = isObjectViewpoint(destination)
    const presets = portrait ? portraitCameraPresets : cameraPresets
    const preset: CameraPreset = seated ? seatedCameraPreset(aspect, portrait) : objectView ? objectCameraPresets[destination] : presets[destination]
    const targetPosition = new Vector3(...preset.position)
    const targetLookAt = new Vector3(...preset.target)
    if (!portrait && !seated && destination !== 'overview' && aspect < 0.9) {
      targetPosition.sub(targetLookAt).multiplyScalar(0.9 / aspect).add(targetLookAt)
    }
    const immediate = reducedMotion || (frameloop === 'demand' && phase === 'idle')
    const alpha = immediate ? 1 : 1 - Math.exp(-delta * 5.5)
    camera.position.lerp(targetPosition, alpha)
    lookAt.current.lerp(targetLookAt, alpha)
    camera.fov = immediate ? preset.fov : MathUtils.damp(camera.fov, preset.fov, 5.5, delta)
    screenOffset.current = MathUtils.lerp(screenOffset.current, preset.screenOffset ?? 0, alpha)

    const arrivalDistance = seated ? 0.008 : 0.035
    const arrived = camera.position.distanceTo(targetPosition) < arrivalDistance
      && lookAt.current.distanceTo(targetLookAt) < arrivalDistance

    const justArrived = phase === 'traveling' && arrived && !(seated && panel === 'contact')
    if (justArrived) {
      if (seated || objectView) {
        camera.position.copy(targetPosition)
        lookAt.current.copy(targetLookAt)
        camera.fov = preset.fov
        screenOffset.current = preset.screenOffset ?? 0
      }
    }
    // A lens shift keeps the object's face square to the camera and clear of the card.
    camera.filmOffset = screenOffset.current * 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * aspect * camera.getFilmWidth()
    camera.lookAt(lookAt.current)
    camera.updateProjectionMatrix()
    if (justArrived) dispatch({ type: 'ARRIVE', destination })
  })

  return null
}
