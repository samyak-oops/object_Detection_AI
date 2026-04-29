import { useEffect, useRef, useState, useCallback } from "react";

export function useDetection(confidence=0.5){
    const [detections, setDetections] = useState([])
    const [frame, setFrame] = useState(null)
    const [connected , setConnected] = useState(false)
    const wsRef = useRef(null)

    const connect = useCallback(() =>{
        wsRef.current = new WebSocket(import.meta.env.VITE_WS_URL + "/ws")

        wsRef.current.onopen = () =>{
            setConnected(true)
            console.log("WebSocket connected")
        }

        wsRef.current.onclose = () => setConnected(false)

        wsRef.current.onmessage = (e) => {
            const data = JSON.parse(e.data)
            setFrame("data:image/jpeg;base64," + data.frame)
            setDetections(
                data.detections.filter(d => d.confidence >= confidence)
            )
        }
    },[confidence])

    useEffect(() => {
        connect()
        return () => wsRef.current?.close()
    },[connect])
    return {detections, frame, connected}
    
}
