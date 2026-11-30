const categories = [
  { number: "01", name: "Tech & Gadgets", description: "Smart little upgrades", icon: "⌘" },
  { number: "02", name: "Style & Fashion", description: "Wear your personality", icon: "✳" },
  { number: "03", name: "Jewellery", description: "Details that matter", icon: "◇" },
  { number: "04", name: "Everyday Finds", description: "Things you will love", icon: "♡" }
];

function Discovery({ onChoose }) {
  return (
    <section className="discovery" id="categories">
      <div className="discovery-heading"><p>TAKE A LOOK AROUND</p><h2>Something for every mood.</h2></div>
      <div className="category-grid">
        {categories.map((category) => (
          <button className="category-card" key={category.number} onClick={() => onChoose(category.name)}>
            <div className="category-top"><span>{category.number}</span><span className="category-icon">{category.icon}</span></div>
            <h3>{category.name}</h3><p>{category.description}</p><span className="category-arrow">↗</span>
          </button>
        ))}
      </div>
    </section>
  );
}
export default Discovery;
