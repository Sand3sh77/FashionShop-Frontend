import { Routes, Route, Link } from "react-router-dom";
import AddProduct from "./components/AddProduct";
import UpdateProduct from "./components/UpdateProduct";
import DeleteProduct from "./components/DeleteProduct";
import SeasonSummary from "./components/SeasonSummary";
import Top10 from "./components/Top10";
import RatingFilter from "./components/RatingFilter";

function App() {
  return (
    <>
      <nav>
        <Link to="/">Add</Link> |
        <Link to="/update">Update</Link> |
        <Link to="/delete">Delete</Link> |
        <Link to="/summary">Summary</Link> |
        <Link to="/top10">Top10</Link> |
        <Link to="/rating">Rating</Link>
      </nav>

      <Routes>
        <Route path="/" element={<AddProduct />} />
        <Route path="/update" element={<UpdateProduct />} />
        <Route path="/delete" element={<DeleteProduct />} />
        <Route path="/summary" element={<SeasonSummary />} />
        <Route path="/top10" element={<Top10 />} />
        <Route path="/rating" element={<RatingFilter />} />
      </Routes>
    </>
  );
}

export default App;
