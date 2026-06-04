import {
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";

export default function Navbar() {
  const { logout } =
    useAuth();

  const navigate =
    useNavigate();

  const handleLogout =
    () => {
      logout();
      navigate("/");
    };

  return (
    <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <div className="text-left">
          <h2 className="mb-0 text-lg font-semibold text-slate-950">
            Employee Dashboard
          </h2>

          <p className="text-sm text-slate-500">
            Workforce overview
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
