import { Routes, Route, Navigate } from "react-router-dom";
import { UserProvider, useUser } from "./context/UserContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import LogFood from "./pages/LogFood";
import Suggestions from "./pages/Suggestions";
import OrderConfirmation from "./pages/OrderConfirmation";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";

function AppRoutes() {
  const { isAuthenticated, user } = useUser();

  return (
    <>
      {isAuthenticated && <Navbar />}
      <Routes>
        {/* Public Routes */}
        {!isAuthenticated ? (
          <>
            <Route path="/" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : !user?.onboardingComplete ? (
          <>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="*" element={<Navigate to="/onboarding" />} />
          </>
        ) : (
          <>
            {/* Protected Routes */}
            <Route path="/" element={<LogFood />} />
            <Route path="/suggestions" element={<Suggestions />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </>
  );
}

function App() {
  return (
    <UserProvider>
      <div className="min-h-screen bg-linear-to-br from-slate-950 to-slate-900 text-white">
        <AppRoutes />
      </div>
    </UserProvider>
  );
}

export default App;
