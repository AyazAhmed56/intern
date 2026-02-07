import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [role, setRole] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const roleData = {
    "Frontend Developer": {
      icon: (
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
      tasks: [
        {
          title: "Implement responsive navigation menu",
          priority: "High",
          dueDate: "2 days",
        },
        {
          title: "Optimize page load performance",
          priority: "Medium",
          dueDate: "5 days",
        },
        {
          title: "Create reusable component library",
          priority: "Low",
          dueDate: "1 week",
        },
        {
          title: "Fix cross-browser compatibility issues",
          priority: "High",
          dueDate: "3 days",
        },
      ],
      stats: { activeProjects: 5, completedTasks: 24, pendingReviews: 3 },
    },
    "Backend Developer": {
      icon: (
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
          />
        </svg>
      ),
      tasks: [
        {
          title: "Design database schema for new feature",
          priority: "High",
          dueDate: "3 days",
        },
        {
          title: "Implement user authentication API",
          priority: "High",
          dueDate: "4 days",
        },
        {
          title: "Optimize database query performance",
          priority: "Medium",
          dueDate: "1 week",
        },
        {
          title: "Write API documentation",
          priority: "Low",
          dueDate: "1 week",
        },
      ],
      stats: { activeProjects: 4, completedTasks: 31, pendingReviews: 2 },
    },
    "UI / UX Designer": {
      icon: (
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      ),
      tasks: [
        {
          title: "Create wireframes for mobile app",
          priority: "High",
          dueDate: "2 days",
        },
        {
          title: "Conduct user research interviews",
          priority: "Medium",
          dueDate: "5 days",
        },
        {
          title: "Update design system components",
          priority: "Low",
          dueDate: "1 week",
        },
        {
          title: "Design onboarding flow screens",
          priority: "High",
          dueDate: "4 days",
        },
      ],
      stats: { activeProjects: 6, completedTasks: 18, pendingReviews: 4 },
    },
    Artist: {
      icon: (
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      tasks: [
        {
          title: "Complete character illustration series",
          priority: "High",
          dueDate: "3 days",
        },
        {
          title: "Create marketing poster design",
          priority: "Medium",
          dueDate: "5 days",
        },
        {
          title: "Sketch concept art for game assets",
          priority: "High",
          dueDate: "2 days",
        },
        {
          title: "Digital painting commission work",
          priority: "Low",
          dueDate: "1 week",
        },
      ],
      stats: { activeProjects: 7, completedTasks: 42, pendingReviews: 5 },
    },
    "Video Editor": {
      icon: (
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      ),
      tasks: [
        {
          title: "Edit promotional video for product launch",
          priority: "High",
          dueDate: "2 days",
        },
        {
          title: "Color grade documentary footage",
          priority: "Medium",
          dueDate: "4 days",
        },
        {
          title: "Create motion graphics for intro",
          priority: "High",
          dueDate: "3 days",
        },
        {
          title: "Add sound effects and music mixing",
          priority: "Low",
          dueDate: "1 week",
        },
      ],
      stats: { activeProjects: 3, completedTasks: 28, pendingReviews: 1 },
    },
  };

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError || !userData?.user) {
          navigate("/login");
          return;
        }

        setUserName(userData.user.user_metadata?.full_name || "User");

        const { data, error } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", userData.user.id)
          .single();

        if (error || !data) {
          navigate("/select-role");
          return;
        }

        setRole(data.role);
      } catch (err) {
        console.error("Error fetching role:", err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <svg
            className="animate-spin h-10 w-10 sm:h-12 sm:w-12 text-slate-900 mx-auto mb-4"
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
          <p className="text-slate-600 text-sm sm:text-base">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  const currentRoleData = roleData[role] || roleData["Frontend Developer"];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700 border-red-200";
      case "Medium":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "Low":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Left: Role Info */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white shrink-0">
                {currentRoleData.icon}
              </div>
              <div className="min-w-0">
                <h1 className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                  {role}
                </h1>
                <p className="text-xs text-slate-500 hidden sm:block">
                  Dashboard
                </p>
              </div>
            </div>

            {/* Right: Desktop Actions */}
            <div className="hidden sm:flex items-center space-x-3">
              <button
                onClick={() => navigate("/select-role")}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Change Role
              </button>
              <button
                onClick={handleLogout}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <svg
                className="w-6 h-6 text-slate-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="sm:hidden py-3 space-y-2 border-t border-slate-200">
              <button
                onClick={() => {
                  navigate("/select-role");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Change Role
              </button>
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Welcome Section */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
            Welcome back, {userName}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Here's an overview of your projects and tasks
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Active Projects */}
          <div className="bg-white rounded-lg border border-slate-200 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="text-xs sm:text-sm font-medium text-slate-600">
                Active Projects
              </h3>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              {currentRoleData.stats.activeProjects}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              In progress
            </p>
          </div>

          {/* Completed Tasks */}
          <div className="bg-white rounded-lg border border-slate-200 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="text-xs sm:text-sm font-medium text-slate-600">
                Completed Tasks
              </h3>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-100 rounded-lg flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              {currentRoleData.stats.completedTasks}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">This month</p>
          </div>

          {/* Pending Reviews */}
          <div className="bg-white rounded-lg border border-slate-200 p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="text-xs sm:text-sm font-medium text-slate-600">
                Pending Reviews
              </h3>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              {currentRoleData.stats.pendingReviews}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Awaiting feedback
            </p>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="bg-white rounded-lg border border-slate-200 mb-6 sm:mb-8">
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                Recent Tasks
              </h3>
              <button className="text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900">
                View all
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {currentRoleData.tasks.map((task, index) => (
              <div
                key={index}
                className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="flex items-start sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-medium text-slate-900 mb-2">
                      {task.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getPriorityColor(task.priority)}`}
                      >
                        {task.priority}
                      </span>
                      <span className="text-xs text-slate-500">
                        Due in {task.dueDate}
                      </span>
                    </div>
                  </div>
                  <svg
                    className="w-5 h-5 text-slate-400 shrink-0 hidden sm:block"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <button className="bg-white border-2 border-slate-200 rounded-lg p-4 sm:p-6 text-left hover:border-slate-300 hover:shadow-sm transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">
              New Project
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Start a new project
            </p>
          </button>

          <button className="bg-white border-2 border-slate-200 rounded-lg p-4 sm:p-6 text-left hover:border-slate-300 hover:shadow-sm transition-all">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">
              Browse Tasks
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Find new opportunities
            </p>
          </button>

          <button className="bg-white border-2 border-slate-200 rounded-lg p-4 sm:p-6 text-left hover:border-slate-300 hover:shadow-sm transition-all sm:col-span-2 lg:col-span-1">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-violet-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">
              Portfolio
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Manage your work
            </p>
          </button>
        </div>
      </main>
    </div>
  );
}
