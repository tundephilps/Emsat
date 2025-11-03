// src/components/ProgressSteps.tsx


interface ProgressStepsProps {
  currentStep: number;
  steps: string[];
}

export default function ProgressSteps({ currentStep, steps }: ProgressStepsProps) {
  return (
    <div className="flex justify-between items-center bg-blue-50 px-6 py-4 rounded-t-lg mb-6">
      {steps.map((label, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;

        return (
          <div key={index} className="flex flex-col items-center text-center w-full relative">
            {/* Circle */}
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full border-2 text-sm font-semibold z-10 ${
                isActive
                  ? 'text-[#ffffff] bg-[#178ac1] border-gray-300'
                  : isCompleted
                  ? 'bg-blue-400 text-white border-blue-400'
                  : 'bg-white text-gray-500 border-gray-300'
              }`}
            >
              {index + 1}
            </div>

            {/* Label */}
            <span className={`mt-2 text-sm font-semibold ${isActive ? 'text-[#178ac1] font-medium' : 'text-gray-500'}`}>
              {label}
            </span>

            {/* Line Connector */}
            {index < steps.length - 1 && (
              <div
                className={`absolute top-4 left-full h-0.5 w-full -ml-2 ${
                  isCompleted ? 'bg-blue-400' : 'bg-gray-300'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
