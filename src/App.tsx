import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ResourcesPage from "./pages/ResourcesPage";
import StatisticsPage from "./pages/StatisticsPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import WhoWeArePage from "./pages/WhoWeArePage";
import MissionPage from "./pages/MissionPage";
import TeamPage from "./pages/TeamPage";
import UpskillPage from "./pages/UpskillPage";
import ITSupportPage from "./pages/ITSupportPage";
import ProjectManagementPage from "./pages/ProjectManagementPage";
import DataAnalysisPage from "./pages/DataAnalysisPage";
import PricingPage from "./pages/PricingPage";
import ContactPage from "./pages/ContactPage";
import MarketsPage from "./pages/MarketsPage";
import VirtualCardPage from "./pages/VirtualCardPage";
import NotFound from "./pages/NotFound";
import AdminPanel from "./admin/AdminPanel";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* admin lives outside the public layout */}
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/admin/*" element={<AdminPanel />} />

        <Route element={<Layout />}>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/who-we-are" element={<WhoWeArePage />} />
          <Route path="/mission-statement" element={<MissionPage />} />
          <Route path="/the-team" element={<TeamPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/upskill" element={<UpskillPage />} />

          {/* Services */}
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/services/web-design-development"
            element={<ServiceDetailPage />}
          />
          <Route path="/services/seo" element={<ServiceDetailPage />} />
          <Route
            path="/services/social-media-marketing"
            element={<ServiceDetailPage />}
          />
          <Route
            path="/services/artificial-public-response"
            element={<ServiceDetailPage />}
          />
          <Route path="/it-support" element={<ITSupportPage />} />
          <Route path="/pricing" element={<PricingPage />} />

          {/* Collaboration */}
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route
            path="/project-management"
            element={<ProjectManagementPage />}
          />
          <Route path="/data-analysis" element={<DataAnalysisPage />} />

          {/* Commerce */}
          <Route path="/international-market" element={<MarketsPage />} />
          <Route path="/virtual-card" element={<VirtualCardPage />} />

          {/* Resources & contact */}
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/contact-us" element={<ContactPage />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
