export default function StudentLearningOutcomes() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      {/* Icon */}
      <div className="mb-6">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0118 20.944H6a12.083 12.083 0 01-.16-10.366L12 14z" />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-blue-500 text-center mb-4">
        Student Learning Outcomes Platform
      </h1>

      {/* Subheading */}
      <p className="text-gray-600 text-center max-w-2xl mb-8">
        Monitor, analyze, and improve educational effectiveness with comprehensive tracking
        of assessment data, academic progress, and performance metrics.
      </p>

      {/* Footer Section */}
      <div className="mt-10 text-center">
        <h2 className="text-2xl font-semibold mb-2">Comprehensive Learning Management</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Empowering educators and students with data-driven insights and progress tracking tools.
        </p>
      </div>
    </div>
  );
}
