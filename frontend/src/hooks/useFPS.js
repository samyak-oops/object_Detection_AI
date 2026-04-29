import { useEffect, useRef, useState } from "react";

export function useFPS(frame){
    const [fps,setfps] = useState(0)
    const frameCount = useRef(0) 
    const lastTime = useRef(Date.now())

    useEffect(() => {
        if(!frame) return
        frameCount.current++
        const now = Date.now()
        const elapsed = now - lastTime.current

        if(elapsed >= 1000) {
            setfps(Math.round((frameCount.current / elapsed)*1000))
            frameCount.current = 0
            lastTime.current = now
        }
    },[frame])

    return fps
}