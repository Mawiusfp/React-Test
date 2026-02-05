import { useState } from "react";
import './Counter.css'

function Counter() {

    const [count, setCount] = useState(0);

    const countUp = () => setCount(count + 1);
    const countDown = () => setCount(count - 1);

    return (
        <div className="counter-container">
            <h3>Counter</h3>
            <div className="counter-value">{count}</div>
            <div className="counter-buttons">
                <button onClick={countUp}>Increase</button>
                <button onClick={countDown}>Decrease</button>
            </div>
        </div>
    );
}

export default Counter