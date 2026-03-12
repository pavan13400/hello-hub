import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EmergencyProvider } from "@/context/EmergencyContext";
import HomeScreen from "./pages/HomeScreen";
import QRScanScreen from "./pages/QRScanScreen";
import EmergencyReportScreen from "./pages/EmergencyReportScreen";
import HospitalSuggestionScreen from "./pages/HospitalSuggestionScreen";
import SendReportScreen from "./pages/SendReportScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <EmergencyProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/scan" element={<QRScanScreen />} />
            <Route path="/report" element={<EmergencyReportScreen />} />
            <Route path="/hospitals" element={<HospitalSuggestionScreen />} />
            <Route path="/send" element={<SendReportScreen />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </EmergencyProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
