import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateItem from "./pages/CreateItem";
import AllItems from "./pages/AllItems";
import ViewItem from "./pages/ViewItem";
import EditItem from "./pages/EditItem";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ minHeight: "calc(100vh - 70px)", padding: "0 0 60px" }}>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/create"      element={<CreateItem />} />
          <Route path="/items"       element={<AllItems />} />
          <Route path="/items/:id"   element={<ViewItem />} />
          <Route path="/edit/:id"    element={<EditItem />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
