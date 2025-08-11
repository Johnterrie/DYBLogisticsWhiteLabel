import React from "react";

interface StepProgressBarProps {
  currentStep: number;
  totalSteps: number;
  onNext?: () => void;
}

const StepProgressBar: React.FC<StepProgressBarProps> = ({
  currentStep,
  totalSteps,
  onNext,
}) => {
  const progressPercent = (currentStep / totalSteps) * 100;
  return (
    <div className="w-full 2xl:px-72 py-4 sm:px-6 md:px-12 lg:px-24 xl:px-40">
      <div className="flex items-center gap-4 w-full">
        {/* Progress Line Container */}
        <div className="relative flex-1 h-1 bg-gray-400 rounded-full">
          <div
            className="absolute top-0 left-0 h-1 rounded-full bg-primary"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Text */}
        <div className="text-sm text-gray-600 whitespace-nowrap">
          Step {currentStep} of {totalSteps}
        </div>

        {/* Next Button */}
        <button
          onClick={onNext}
          className="bg-primary w-[149.58px] text-white px-4 py-1.5 text-sm rounded-md hover:bg-orange-600 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StepProgressBar;
