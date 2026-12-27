import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import UpcomingSection from "./sections/UpcomingSection.jsx";

createRoot(document.getElementById("calendar")).render(
  <StrictMode>
    <UpcomingSection />
  </StrictMode>
);
