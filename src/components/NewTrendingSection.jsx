import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { list } from "../Data/product";
import ProductCard from "./ProductCart";
import "./NewTrendingSection.css";

function NewTrendingSection({ typeFilter }) { // <-- added prop "typeFilter"
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  // <-- filter list based on type
  const filteredList = list.filter((item) => item.type === typeFilter);

  return (
    <div className="trending-section">
      <h1 className="trending-heading">
        {typeFilter === "newTrend"
          ? "New & Trending"
          : typeFilter === "bestSellerPico"
          ? "Best Seller Peco"
          : typeFilter === "bestSellerBoliwood"
          ? "Best Seller Bollywood"
          : "Products"}
      </h1>

      <div className="slider-wrapper">
        {/* LEFT BUTTON */}
        <button className="nav-btn left" onClick={scrollLeft}>
          <ChevronLeft size={20} />
        </button>

        {/* SLIDER */}
        <div className="slider-container" ref={sliderRef}>
          {filteredList.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>

        {/* RIGHT BUTTON */}
        <button className="nav-btn right" onClick={scrollRight}>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default NewTrendingSection;
