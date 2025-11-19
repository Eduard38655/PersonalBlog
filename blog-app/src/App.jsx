import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const HomePage = lazy(() => import("./LayoutPages/HomePage"));
const ArticuloPage = lazy(() => import("./LayoutPages/ShowItemsPage"));
const LoginPage = lazy(() => import("./LayoutPages/LoginPage"));
const Dashboard = lazy(() => import("./LayoutPages/DashboardPage"));
const EditPostPage = lazy(() => import("./Components/EditPost.jsx"));
const AddPostPage = lazy(() => import("./Components/AddPost.jsx"));
const PageNotFound=lazy(()=>import("./LayoutPages/PageNotFound.jsx"))

function App() {
  return (
    <BrowserRouter basename="/PersonalBlog">
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articulo/:id" element={<ArticuloPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard_profile" element={<Dashboard />} />
          <Route path="/Edit_Post/:name/:id" element={<EditPostPage />} />
          <Route path="/Add_Post" element={<AddPostPage />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
