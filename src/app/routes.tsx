import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import CaseStudies from "./pages/CaseStudies";
import AISolutions from "./pages/AISolutions";
import Platforms from "./pages/Platforms";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "services/:id", Component: ServiceDetail },
      { path: "case-studies", Component: CaseStudies },
      { path: "ai-solutions", Component: AISolutions },
      { path: "platforms", Component: Platforms },
      { path: "pricing", Component: Pricing },
      { path: "blog", Component: Blog },
      { path: "contact", Component: Contact },
    ],
  },
]);
