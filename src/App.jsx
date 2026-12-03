import { useState, useEffect } from 'react';

function App() {

    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {

        let timer;

        if (running) {
            timer = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        }

        return () => clearInterval(timer);

    }, [running]);

 
       return (
    <div className="stopwatch-container">
        <div className="stopwatch-card">

            <h1>STOPWATCH</h1>
            <p className="subtitle">Track every second</p>

            <div className="timer">
                {String(Math.floor(seconds / 3600)).padStart(2, '0')}:
                {String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')}:
                {String(seconds % 60).padStart(2, '0')}
            </div>

            <div className="button-group">
                <button className="start-btn" onClick={() => setRunning(true)}>
                    Start
                </button>

                <button className="stop-btn" onClick={() => setRunning(false)}>
                    Stop
                </button>

                <button className="reset-btn" onClick={() => {
                    setRunning(false);
                    setSeconds(0);
                }}>
                    Reset
                </button>
            </div>

            <p className="footer-text">Precision in Every Second</p>

        </div>
    </div>
);
    
}

export default App;