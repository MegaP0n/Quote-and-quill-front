import {createRoot} from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Login from "./src/components/Login";
    
createRoot(
    document.getElementById("app")
)
.render(
    <BrowserRouter>
    <div>
    <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
    </Routes>
    </div>
    </BrowserRouter>
);