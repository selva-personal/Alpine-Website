import React from "react";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import "../src/react/styles/custom.css";
import "../src/react/styles/style.css";
import { ModalProvider } from "./react/context/ModalContext";
import HomeOne from "./react/components/homes/home/index.jsx";
import AboutPage from "./react/components/about/index.jsx";
import Contact from "./react/components/contact/index.jsx";
import Blogs from "./react/components/blogs/index.jsx";
import Header from "./react/components/layout/header/Header.jsx";
import Footer from "./react/components/layout/footer/Footer.jsx";
import Career from "./react/components/career/index.jsx";
import Services from "./react/components/services/index.jsx";
import SingleService from "./react/components/single-service/index.jsx";
import ScrollToTop from "./react/components/ScrollToTop.jsx";
import HireModal from "./react/components/modals/HireModal.jsx";
import PrivacyPage from "./react/app/(LayoutOther)/privacy-policy/page.jsx";
import SingleJobPage from "./react/app/(LayoutOther)/career/[job]/page.jsx";
import JobApplyModal from "./react/components/modals/JobApplyModal.jsx";

function App() {
  return (
    <ModalProvider>
      <Router>
        <LayoutWithHeader />
      </Router>
    </ModalProvider>
  );
}

function LayoutWithHeader() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      <Header headerPrimary={isHomePage} />{" "}
      {/* Conditionally pass headerPrimary */}
      <Routes>
        <Route path="/" element={<HomeOne />} />
        {/* MAIN path */}
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
        <Route path="/career" element={<Career />} />

        {/* Career job page */}

        <Route
          path="/career/content-writer"
          element={<SingleJobPage job={"content-writer"} />}
        />

        <Route
          path="/career/frontend-developer"
          element={<SingleJobPage job={"frontend-developer"} />}
        />

        <Route
          path="/career/backend-developer-node-(mid-level)"
          element={<SingleJobPage job={"backend-developer-node-(mid-level)"} />}
        />

        <Route
          path="/career/junior-devops-engineer"
          element={<SingleJobPage job={"junior-devops-engineer"} />}
        />

        <Route
          path="/career/sqa-engineer"
          element={<SingleJobPage job={"sqa-engineer"} />}
        />

        <Route
          path="/career/unreal-engine-developer"
          element={<SingleJobPage job={"unreal-engine-developer"} />}
        />

        {/* Service single page */}

        <Route
          path="/services/inpatient-medical-coding-services"
          element={
            <SingleService
              singleServiceName={"inpatient-medical-coding-services"}
            />
          }
        />
        <Route
          path="/services/outpatient-medical-coding-services"
          element={
            <SingleService
              singleServiceName={"outpatient-medical-coding-services"}
            />
          }
        />
        <Route
          path="/services/risk-adjustment"
          element={<SingleService singleServiceName={"risk-adjustment"} />}
        />
        <Route
          path="/services/value-added-services"
          element={<SingleService singleServiceName={"value-added-services"} />}
        />
        {/* <Route
          path="/services/revenue-cycle-management"
          element={
            <SingleService singleServiceName={"revenue-cycle-management"} />
          }
        /> */}
        <Route
          path="/services/physician-quality-reporting"
          element={
            <SingleService singleServiceName={"physician-quality-reporting"} />
          }
        />
        {/* 
        <Route path="/blog" element={<Blogs />} />
        
        */}

        {/* TEMP PATHS */}
        {/* <Route path="/about" element={<Navigate to="/" />}/>      */}
        {/* <Route path="/contact" element={<Navigate to="/" />} /> 
        <Route path="/services" element={<Navigate to="/" />}/>
        */}
        <Route path="/blog" element={<Navigate to="/" />} />
        <Route
          path="/services/revenue-cycle-management"
          element={<Services  />}
        />
        {/* <Route path="/career" element={<Navigate to="/" />} /> */}
        {/* <Route
          path="/services/inpatient-medical-coding-services"
          element={<Services  />}
        />
        <Route
          path="/services/outpatient-medical-coding-services"
          element={<Services  />}
        />
        <Route
          path="/services/risk-adjustment"
          element={<Services  />}
        />
        <Route
          path="/services/value-added-services"
          element={<Services  />}
        />
        <Route
          path="/services/revenue-cycle-management"
          element={<Services  />}
        />
        <Route
          path="/services/physician-quality-reporting"
          element={<Services  />}
        /> */}
      </Routes>
      <ScrollToTop />
      <Footer />
      <HireModal />
      <JobApplyModal />
    </>
  );
}

export default App;
