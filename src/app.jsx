import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/Home";
import AddProduct from "./components/AddProduct";
import UpdateProduct from "./components/UpdateProduct";
import DeleteProduct from "./components/DeleteProduct";
import SeasonSummary from "./components/SeasonSummary";
import Top10 from "./components/Top10";
import RatingFilter from "./components/RatingFilter";

function App() {
  const linkClasses = ({ isActive }) =>
    isActive
      ? "px-4 py-2 rounded-md bg-sky-600 text-white font-semibold shadow-md transition duration-200"
      : "px-4 py-2 rounded-md text-sky-700 hover:bg-sky-100 hover:text-sky-800 transition duration-200";

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md py-4 px-10 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50 border-b border-sky-200">
        <NavLink to="/" className="text-2xl font-bold text-sky-700 mr-6">
          Fashion Shop
        </NavLink>
        <div className="flex items-center gap-2">
          <NavLink to="/add" className={linkClasses}>
            Add
          </NavLink>
          <NavLink to="/summary" className={linkClasses}>
            Summary
          </NavLink>
          <NavLink to="/top10" className={linkClasses}>
            Top 10
          </NavLink>
          <NavLink to="/rating" className={linkClasses}>
            Rating
          </NavLink>
        </div>
      </nav>

      {/* Content */}
      <div className="py-10 px-4 mb-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddProduct />} />
          <Route path="/update/:id" element={<UpdateProduct />} />
          <Route path="/delete" element={<DeleteProduct />} />
          <Route path="/summary" element={<SeasonSummary />} />
          <Route path="/top10" element={<Top10 />} />
          <Route path="/rating" element={<RatingFilter />} />
        </Routes>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-sky-200 mt-20 py-4 text-center text-sky-700 text-sm">
        © 2025 | Kushal Poudel assignment
      </footer>
    </div>
  );
}

export default App;
