import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import Dashboard from "@/pages/Dashboard";
import Channels from "@/pages/Channels";
import Tickets from "@/pages/Tickets";
import Callback from "@/pages/Callback";
import Standards from "@/pages/Standards";
import Rectification from "@/pages/Rectification";
import Analysis from "@/pages/Analysis";
import TicketDrawer from "@/components/ui/TicketDrawer";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/channels" element={<Channels />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/callback" element={<Callback />} />
          <Route path="/standards" element={<Standards />} />
          <Route path="/rectification" element={<Rectification />} />
          <Route path="/analysis" element={<Analysis />} />
        </Route>
      </Routes>
      <TicketDrawer />
    </Router>
  );
}
