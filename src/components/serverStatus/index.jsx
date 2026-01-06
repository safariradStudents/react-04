import { useState } from "react";

const ServerStatus = () => {
    const [state, setState] = useState(true)

    const handleStart = () => {
        setState(true)
    }
    const handleStop = () => {
        setState(false)
    }
    if (state) {
        return (
            <div style={{ color: "green" }}>
                <h1>server is runing!!!</h1>
                <button onClick={handleStop}>stop server</button>
            </div>
        )
    } else {
        return (
            <div style={{ color: "red" }}>
                <h1>server is Stop!!!!</h1>
                <button onClick={handleStart}>start server</button>
            </div>
        )
    }
}


export default ServerStatus;