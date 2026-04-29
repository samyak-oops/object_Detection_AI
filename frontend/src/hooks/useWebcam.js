import { useEffect, useRef, useState } from "react";

export function useWebcam(){
    const videoRef = useRef(null)
    const [ready, setReady] = useState(false)
    const [error, setError] = useState(null)
    const [dimensions, setDimensions] = useState({w: 640, h:480})

    useEffect(() => {
        let stream = null
        const startCamera = async () => {
            try{
                stream = await navigator.mediaDevices.getUserMedia({
                    video: {width:640, height: 480, facingMode: "user"},
                    audio: false
                })
                if(videoRef.current){
                    videoRef.current.srcObject = stream
                    videoRef.current.onloadedmetadata = () => {
                        setDimensions({
                            w: videoRef.current.videoWidth,
                            h: videoRef.current.videoHeight
                        })
                        setReady(true)
                    }
                }
            } catch (err) {
        if (err.name === "NotAllowedError") {
          setError("Camera permission denied. Please allow camera access.")
        } else if (err.name === "NotFoundError") {
          setError("No camera found on this device.")
        } else {
          setError("Could not access camera: " + err.message)
        }
      }
    }
    startCamera()

    // cleanup - stop all tracks on unmount
    return () => {
        if (stream){
            stream.getTracks().forEach(track => track.stop()) 
        }
    }
    },[])

    return {videoRef, ready, error, dimensions }
}