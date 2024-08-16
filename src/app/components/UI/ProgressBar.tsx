import { SetStateAction } from "react";

interface ProgressBarProps {
    progressBarValue: number;
    setProgressBarValue: (event: SetStateAction<number>) => void;
}
export default function ProgressBar({progressBarValue, setProgressBarValue}: ProgressBarProps){

    if (progressBarValue < 100) {
        setTimeout(() => setProgressBarValue(progressBarValue + 1), 5);
    }
    return(
        <>
            <div className="progress-bar">
                <div className="progress-bar__filler">
                </div>
            </div>
            <style jsx>{`
                .progress-bar {
                    margin: auto;
                    width: 60%;
                    height: 5px;
                    background-color: #f8f9fa;
                    border-radius: 10px 10px 10px 10px;
                }
                .progress-bar__filler {
                    animation: fill 2s ease-in-out;
                    height: 100%;
                    background-color: #007bff;
                    border-radius: 10px 10px 10px 10px;
                    width: ${progressBarValue}%;
                }
            `}</style>
        </>
    )
}