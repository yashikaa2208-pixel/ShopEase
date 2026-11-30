function CategoryFilter({ selected, onSelect }) {
  const categories = ["All", "Tech & Gadgets", "Style & Fashion", "Jewellery", "Everyday Finds"];
  return (
    <div className="filter-list">
      {categories.map((category) => (
        <button
          key={category}
          className={selected === category ? "filter-button active" : "filter-button"}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
export default CategoryFilter;
