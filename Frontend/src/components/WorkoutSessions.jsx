import React from "react";

const WorkoutSessions = () => {
    return (
        <section className="workout_session">
            <div className="wrapper">
                <h1>TOP WORKOUT SESSION</h1>
                <p>Push your limits with our top workout sessions designed to build strength, boost endurance, and improve overall fitness. </p>
                <img src="/img5.jpg" alt="workout"/>
            </div>
            <div className="wrapper">
                <h1>FEATURED BOOTCAMPS</h1>
                <p>High-intensity bootcamps designed to burn fat, build muscle, and keep you energized.</p>
                <div className="bootcamps">
                       <div>
                            <h4>Strength Training</h4>
                            <p>Build muscle and increase power with guided strength workouts.</p>
                        </div>

                        <div>
                            <h4>Cardio Blast</h4>
                            <p>Boost endurance and burn calories with fast-paced routines.</p>
                        </div>

                        <div>
                            <h4>HIIT Workout</h4>
                            <p>Short, intense sessions for maximum fat loss and performance.</p>
                        </div>

                        <div>
                            <h4>Core Focus</h4>
                            <p>Strengthen abs and improve stability with targeted core training.</p>
                        </div>
                </div>
            </div>
        </section>
    )
}

export default WorkoutSessions;