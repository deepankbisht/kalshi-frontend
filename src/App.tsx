import "./index.css";
import { Routes,Route } from "react-router-dom";
import { Auth } from "./pages/Auth";
import { LandingPage } from "./pages/LandingPage";
import { PageLayout } from "./pages/PageLayout";

export function App() {
  return (
    <Routes>
      <Route element={<PageLayout />} >
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<Auth mode="signin" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
      </Route>
    </Routes>
  );
}

export default App;
