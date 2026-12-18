import { useEffect, useRef } from 'react'
import { SceneApp, preloadImages } from './three/SceneApp'

let booted = false

export default function Stage3D({ scene, h = 280 }) {
  const ref = useRef(null)
  const appRef = useRef(null)

  useEffect(() => {
    if (!booted) { preloadImages(); booted = true }
    let app = null
    try {
      app = new SceneApp(ref.current)
      appRef.current = app
    } catch (e) {
      console.warn('WebGL unavailable', e)
      ref.current.parentElement.classList.add('no3d')
    }
    return () => { if (app) app.dispose(); appRef.current = null }
  }, [])

  useEffect(() => {
    if (scene) appRef.current?.setScene(scene)
  }, [scene])

  return (
    <div className="stage" style={{ height: h }}>
      <canvas ref={ref} />
      <div className="stage-hint">drag to orbit</div>
    </div>
  )
}
