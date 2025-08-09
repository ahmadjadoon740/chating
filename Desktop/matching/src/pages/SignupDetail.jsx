import React, { useState } from "react";
import toast from "react-hot-toast";

const SignupDetail = () => {
  const [activeCard, setActiveCard] = useState(null);

  const cards = [
    {
      id: "jobseeker",
      title: "Job Seeker",
      description: "Find your dream job with personalized matches",
      colorClass: "purple",
      features: [
        "AI-powered job matching",
        "Salary benchmarking",
        "Interview preparation",
        "Career coaching",
      ],
    },
    {
      id: "employer",
      title: "Employer",
      description: "Hire top talent for your team",
      colorClass: "green",
      features: [
        "Smart candidate sourcing",
        "Employer branding",
        "Automated screening",
        "Dedicated support",
      ],
    },
  ];

  const colorMap = {
    purple: {
      bgGradient: "bg-gradient-to-r from-purple-500 to-purple-600",
      bgLight: "bg-purple-100",
      text: "text-purple-600",
      button: "bg-gradient-to-r from-purple-500 to-purple-600",
    },
    green: {
      bgGradient: "bg-gradient-to-r from-green-500 to-green-600",
      bgLight: "bg-green-100",
      text: "text-green-600",
      button: "bg-gradient-to-r from-green-500 to-green-600",
    },
  };

  const handleRoleSelect = (role) => {
    toast.success(`Selected role: ${role}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Join Our <span className="text-blue-600">Professional Network</span>
          </h1>
          <p className="text-lg text-gray-600">
            Select your role to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card) => {
            const colors = colorMap[card.colorClass];
            return (
              <div
                key={card.id}
                onMouseEnter={() => setActiveCard(card.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`relative bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 ${
                  activeCard === card.id
                    ? "shadow -translate-y-5 duration-500 transition-all"
                    : ""
                }`}
              >
                <div className={`h-2 ${colors.bgGradient}`} />
                <div className="p-8">
                  <div
                    className={`${colors.bgLight} p-4 rounded-full inline-flex mb-6`}
                  >
                    <svg
                      className={`h-8 w-8 ${colors.text}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      {card.id === "jobseeker" ? (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      ) : (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      )}
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 mb-5">{card.description}</p>

                  <ul className="space-y-2 mb-6">
                    {card.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <svg
                          className={`h-5 w-5 ${colors.text} mr-2`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3 px-6 ${colors.button} text-white font-medium rounded-lg transition-all hover:opacity-90`}
                    onClick={() => handleRoleSelect(card.title)}
                  >
                    Join as {card.title}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SignupDetail;
