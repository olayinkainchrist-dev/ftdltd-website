import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Home from "./components/pages/Home";
import AboutUs from "./components/pages/AboutUs";
import OurPeople from "./components/pages/OurPeople";
import OurHistory from "./components/pages/OurHistory";
import Services from "./components/pages/Services";
import Projects from "./components/pages/Projects";
import Career from "./components/pages/Career";
import ContactUs from "./components/pages/ContactUs";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: AboutUs },
      { path: "people", Component: OurPeople },
      { path: "history", Component: OurHistory },
      { path: "services", Component: Services },
      { path: "projects", Component: Projects },
      { path: "career", Component: Career },
      { path: "contact", Component: ContactUs },
    ],
  },
]);
