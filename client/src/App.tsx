// client/src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { SignedIn, SignedOut,  UserButton } from "@clerk/clerk-react";
import {Dashboard}from "./pages/dashboard";
import {Auth} from "./pages/auth";
import { FinancialRecordsProvider } from "./contexts/financial-record-context";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="navbar">
          <Link to="/">Dashboard</Link>
          <SignedIn>
            <UserButton />
          </SignedIn>
          
        </div>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <SignedIn>
                  <FinancialRecordsProvider>
                    <Dashboard />
                  </FinancialRecordsProvider>
                </SignedIn>
                <SignedOut>
                  <Navigate to="/auth" />
                </SignedOut>
              </>
            }
          />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
