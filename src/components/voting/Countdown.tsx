import React, { useEffect, useState } from 'react';

interface CountdownProps {
    targetDate: Date;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
    const calculateTimeLeft = () => {
        const difference = targetDate.getTime() - new Date().getTime();
        let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

        if (difference > 0) {
            const totalSeconds = Math.floor(difference / 1000);
            timeLeft = {
                days: Math.floor(totalSeconds / (60 * 60 * 24)),
                hours: Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60)),
                minutes: Math.floor((totalSeconds % (60 * 60)) / 60),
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

    let displayTime: string;

    if (timeLeft.days > 0) {
        displayTime = `${timeLeft.days} Tage ${formatTime(timeLeft.hours)} Stunden`;
    } else if (timeLeft.hours > 0) {
        displayTime = `${formatTime(timeLeft.hours)} Stunden ${formatTime(timeLeft.minutes)} Minuten`;
    } else {
        displayTime = `${formatTime(timeLeft.minutes)} Minuten ${formatTime(timeLeft.seconds)} Sekunden`;
    }

    return (
        <div style={{ textAlign: 'center' }}>
            Abstimmung endet in: {displayTime}
        </div>
    );
};

export default Countdown;
