import { useState } from "react"
import "./counter.css"

const Counter = () => {
    const [data, setData] = useState(0)

    const handleClick = () => {
        setData(data + 1)
    }
    const getColor = (data) => {
        if (data > 10) {
            return 'deepPink'
        }
        if (data > 5) {
            return 'lightBlue'
        }
        return 'yellow'
    }
    return (
        <div className="counter">
            <h1 className={getColor(data)}>Counter:{data}</h1>
            <button onClick={handleClick}>ADD</button>
        </div>
    )
}


export default Counter;