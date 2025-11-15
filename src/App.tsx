import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";

// Lazy-loaded pages (modern approach)
const Home = lazy(() => import("./pages/LandingPage/LandingPage"));
const About = lazy(() => import("./pages/About/About"));
const Blog = lazy(() => import("./pages/Blog/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetails/BlogDetails"));
const Courses = lazy(() => import("./pages/Course/Course"));
const CourseDetail = lazy(() => import("./pages/CourseDetails/CourseDetails"));
const Membership = lazy(() => import("./pages/MemberShip/MemberShip"));
const Checkout = lazy(() => import("./pages/Checkout/Checkout"));
const CourseCalendar = lazy(() => import("./pages/CourseCalendarCreate1/CourseCalendarCreate1"));
const CourseFullView = lazy(() => import("./pages/CourseFullView/CourseFullView"));
const Meeting = lazy(() => import("./pages/Meeting/Meeting"));
const Search = lazy(() => import("./pages/Search/Search"));
const LiteratureCourse = lazy(() => import("./pages/LiteratureCourse/LiteratureCourse"));
const Login = lazy(() => import("./pages/Login/Login"));
const Signup = lazy(() => import("./pages/Register/Register"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

const Suspended = (Element: React.ReactNode) => (
  <Suspense fallback={<div style={{ padding: 24 }}>Loading...</div>}>{Element}</Suspense>
);

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: Suspended(<Home />) },
        { path: "home", element: Suspended(<Home />) },
        { path: "about", element: Suspended(<About />) },
        { path: "blog", element: Suspended(<Blog />) },
        { path: "blog/:id", element: Suspended(<BlogDetail />) },
        { path: "courses", element: Suspended(<Courses />) },
        { path: "courses/:id", element: Suspended(<CourseDetail />) },
        { path: "membership", element: Suspended(<Membership />) },
        { path: "checkout", element: Suspended(<Checkout />) },
        { path: "course-calendar", element: Suspended(<CourseCalendar />) },
        { path: "course-full-view", element: Suspended(<CourseFullView />) },
        { path: "meeting", element: Suspended(<Meeting />) },
        { path: "search", element: Suspended(<Search />) },
        { path: "literature-course", element: Suspended(<LiteratureCourse />) },
        { path: "login", element: Suspended(<Login />) },
        { path: "signup", element: Suspended(<Signup />) },
      ],
    },
    { path: "*", element: Suspended(<NotFound />) },
  ]);

  return <RouterProvider router={router} />;
}