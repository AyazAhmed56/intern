import { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

const roles = [
  {
    id: "frontend",
    title: "Frontend Developer",
    description: "Build responsive and interactive user interfaces",
    icon: (
      <svg
        className="w-6 h-6 sm:w-8 sm:h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
    color: "blue",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    hoverBorderColor: "hover:border-blue-400",
    iconBgColor: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    id: "backend",
    title: "Backend Developer",
    description: "Design and build server-side systems and APIs",
    icon: (
      <svg
        className="w-6 h-6 sm:w-8 sm:h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
        />
      </svg>
    ),
    color: "emerald",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    hoverBorderColor: "hover:border-emerald-400",
    iconBgColor: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    id: "uiux",
    title: "UI / UX Designer",
    description: "Create intuitive and engaging user experiences",
    icon: (
      <svg
        className="w-6 h-6 sm:w-8 sm:h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
    ),
    color: "violet",
    bgColor: "bg-violet-50",
    borderColor: "border-violet-200",
    hoverBorderColor: "hover:border-violet-400",
    iconBgColor: "bg-violet-100",
    iconColor: "text-violet-600",
  },
  {
    id: "artist",
    title: "Artist",
    description: "Produce original artwork and visual content",
    icon: (
      <svg
        className="w-6 h-6 sm:w-8 sm:h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    color: "amber",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    hoverBorderColor: "hover:border-amber-400",
    iconBgColor: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  {
    id: "video-editor",
    title: "Video Editor",
    description: "Edit and produce professional video content",
    icon: (
      <svg
        className="w-6 h-6 sm:w-8 sm:h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
    color: "rose",
    bgColor: "bg-rose-50",
    borderColor: "border-rose-200",
    hoverBorderColor: "hover:border-rose-400",
    iconBgColor: "bg-rose-100",
    iconColor: "text-rose-600",
  },
];

export default function RoleSelect() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = async (role) => {
    setLoading(true);
    setSelectedRole(role.id);

    try {
      const { data, error: userError } = await supabase.auth.getUser();

      if (userError) {
        alert("Error fetching user. Please login again.");
        navigate("/login");
        return;
      }

      const { error: insertError } = await supabase.from("profiles").insert({
        id: data.user.id,
        role: role.title,
      });

      if (insertError) {
        const { error: updateError } = await supabase
          .from("profiles")
          .update({ role: role.title })
          .eq("id", data.user.id);

        if (updateError) {
          alert("Error saving role. Please try again.");
          setLoading(false);
          setSelectedRole(null);
          return;
        }
      }

      navigate("/dashboard");
    } catch (err) {
      alert("An unexpected error occurred. Please try again.", err);
      setLoading(false);
      setSelectedRole(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2 sm:mb-3">
            Select your role
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto px-4">
            Choose the role that best describes your expertise. This will help
            us personalize your experience and show you relevant opportunities.
          </p>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => handleRoleSelect(role)}
              disabled={loading}
              className={`relative bg-white rounded-lg border-2 ${role.borderColor} ${role.hoverBorderColor} p-5 sm:p-6 text-left transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                selectedRole === role.id
                  ? "ring-2 ring-slate-900 ring-offset-2"
                  : ""
              }`}
            >
              {/* Loading Overlay */}
              {loading && selectedRole === role.id && (
                <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center rounded-lg z-10">
                  <svg
                    className="animate-spin h-8 w-8 text-slate-900"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                </div>
              )}

              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 ${role.iconBgColor} ${role.iconColor} rounded-lg mb-3 sm:mb-4`}
              >
                {role.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-1 sm:mb-2">
                {role.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-3 sm:mb-4">
                {role.description}
              </p>

              {/* Arrow */}
              <div className="flex items-center text-xs sm:text-sm font-medium text-slate-700">
                Select role
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>
            </button>
          ))}
        </div>

        {/* Info Banner */}
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
            <div className="flex items-start gap-2 sm:gap-3">
              <div className="shrink-0 mt-0.5">
                <svg
                  className="h-5 w-5 text-blue-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xs sm:text-sm font-medium text-blue-900">
                  You can change this later
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-blue-700">
                  Your role can be updated anytime from your account settings.
                  This helps us customize your dashboard and show you the most
                  relevant projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
