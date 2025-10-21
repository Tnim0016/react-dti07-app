import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DtiPage01 from "./pages/DtiPage01";
import DtiPage02 from "./pages/DtiPage02";
import NotFound from "./pages/Notfound";
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DtiPage01 />} />
          <Route path="/dti02" element={<DtiPage02 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
