import {
  Routes,
  Route,
} from "react-router-dom";

import {
  Toaster,
} from "react-hot-toast";

import Login
  from "./pages/Login";

import Dashboard
  from "./pages/Dashboard";

import ProtectedRoute
  from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />

      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
