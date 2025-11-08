import React from "react";
import { Routes, Route } from "react-router-dom";
import ToolsHome from "./pages/ToolsHome.jsx";
import ToolPage from "./pages/ToolPage.jsx";
import SavedResults from "./pages/SavedResults.jsx";
import Trending from "./pages/Trending.jsx";
import CreateTool from "./pages/CreateTool.jsx";

export default function ToolsRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ToolsHome />} />
      <Route path="create" element={<CreateTool />} />
      <Route path="saved" element={<SavedResults />} />
      <Route path="trending" element={<Trending />} />
      <Route path=":toolId" element={<ToolPage />} />
    </Routes>
  );
}
