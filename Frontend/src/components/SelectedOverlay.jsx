import React, { useState } from 'react';

function Sidebar({
  selectedIngredients,
  toggleIngredient,
  ingredientCount,
  removeAllIngredients,
  copyIngredients,
  setShowSelectedOverlay,
}) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  // Example categories – expand with your full list
  const categories = [
    {
      title: 'Pantry Essentials',
      icon: 'cook svg/All cuisines.png',
      items: ['red oil', 'vegetable oil', 'Maggi', 'Rice', 'salt'],
    },
    // Add more categories here...
  ];

  return (
    <nav className="sidebar" id="sidebar">
      <div className="pantry">
        <div className="head">
          <div className="menu">
            <img
              id="hamburger-main"
              src="svg/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
              alt="Show My Selected Ingredients"
              width="28"
              height="28"
              onClick={() => setShowSelectedOverlay(true)}
            />
          </div>
          <div className="you">
            <h2>Pantry</h2>
            <h5 id="ingredient-count">You have {ingredientCount} Ingredients</h5>
          </div>
          <div className="logo">
            <img
              src="svg/sort_by_alpha_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
              alt="Sort A-Z"
              width="28"
              height="28"
              id="sort-az-btn"
            />
            <div className="more-trigger">
              <img
                id="vertical-dots"
                src="svg/more_vert_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
                alt="More options"
                width="28"
                height="28"
                onClick={() => setShowMoreMenu(!showMoreMenu)}
              />
              {showMoreMenu && (
                <div id="more-menu" className="more-menu">
                  <button onClick={removeAllIngredients}>Remove all ingredients</button>
                  <button onClick={copyIngredients}>Copy ingredients to clipboard</button>
                </div>
              )}
            </div>
          </div>
        </div>

        <form>
          <div className="search">
            <img src="svg/search_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="Search" width="20" height="20" />
            <input
              type="search"
              className="search-p"
              placeholder="add / remove / paste ingredient..."
              aria-label="Search ingredients"
            />
          </div>
        </form>
      </div>

      <div className="categories" id="categories-content">
        {categories.map((cat, index) => (
          <div key={index} className="ingredients glass">
            <div className="grade">
              <img src={cat.icon} className="icons" alt={cat.title} />
              <h3>{cat.title}</h3>
              <img
                src="svg/arrow_drop_down_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
                alt="Expand"
                className="drop"
              />
            </div>
            <hr />
            <div className="buttons">
              {cat.items.map((item) => (
                <button
                  key={item}
                  className={`tag ${selectedIngredients.includes(item) ? 'selected' : ''}`}
                  onClick={() => toggleIngredient(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
        <button className="tag1">Suggest ingredient</button>
      </div>
    </nav>
  );
}

export default Sidebar;