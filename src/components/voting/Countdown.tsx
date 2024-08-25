import React, { useState, useEffect } from 'react';

type CountdownProps = {
    targetDate: Date;
};

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
    const calculateTimeLeft = () => {
        const difference = targetDate.getTime() - new Date().getTime();
        let timeLeft = { minutes: 0, seconds: 0 };

        if (difference > 0) {
            const totalSeconds = Math.floor(difference / 1000);
            timeLeft = {
                minutes: Math.floor(totalSeconds / 60),
                seconds: totalSeconds % 60,
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    const formatTime = (time: number) => {
        return time < 10 ? `0${time}` : time.toString();
    };

    return (
        <div style={{textAlign: 'center'}}>
            Abstimmung endet in: {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
        </div>
    );
};

export default Countdown;
