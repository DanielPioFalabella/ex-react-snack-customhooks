import { useEffect, useState } from "react"

function useCustomPointer(component) {
    const [position, setPosition] = useState({x: 0, y:0})

    useEffect(() => {
        const handlePointer = (e) => {
            setPosition({x: e.clientX, y: e.clientY})
        }
        document.addEventListener("mousemove", handlePointer)

        return () => document.removeEventListener("mousemove", handlePointer)
    }, [])

    return (
        <div style={{
            position: "fixed",
            top: position.y,
            left: position.x,
            transform: "translate(-50%, -50%)",
            cursor: "none"
        }}>
            {component}
        </div>
    )
}

export default useCustomPointer