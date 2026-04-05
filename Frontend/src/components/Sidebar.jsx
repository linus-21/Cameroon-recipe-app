// src/components/Sidebar.jsx
import React, { useState, useRef, useEffect } from 'react';

function Sidebar({
  selectedIngredients,
  toggleIngredient,
  ingredientCount,
  removeAllIngredients,
  copyIngredients,
  showSelectedOverlay,
  setShowSelectedOverlay,
}) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');   // Search state
  const overlayRef = useRef(null);

  // Close overlay when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showSelectedOverlay && overlayRef.current && !overlayRef.current.contains(e.target)) {
        setShowSelectedOverlay(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showSelectedOverlay, setShowSelectedOverlay]);

  const categories = [
    {
      title: "Pantry Essentials",
      icon: "public/cook/All cuisines.png",
      items: ["palm oil", "vegetable oil", "Maggi cube", "Rice", "salt", "bread", "chocolate", "mayonaise", "Margarine"]
    },
    {
      title: "Vegetables & Greens",
      icon: "public/cook/vegetables.png",
      items: ["garlic", "onion", "carrot", "Tomatoes", "cucumber", "corn", "spinach", "pumpkin", "cabbage", "leeks", "lettuce", "eggplant", "beetroot", "red cabbage", "greenspice", "okra", "eru", "njama njama", "coco leaves", "waterleaf", "folere", "cassava leaves", "bitterleaf", "green peper"]
    },
    {
      title: "Starch",
      icon: "public/cook/baking_flours.png",
      items: ["Rice", "corn", "ripe plantains", "unripe plantains", "unripe banana", "potatoes", "sweet potatoes", "yam", "sweet yam", "cocoyams", "red cocoyams", "cassava", "spaghetti", "fresh corn", "bobolo", "miondo", "gari"]
    },
    {
      title: "Pasta/Flour",
      icon: "public/cook/past.png",
      items: ["spaghetti", "macaroni", "rice flour", "corn flour", "cassava flour", "water fufu"]
    },
    {
      title: "Oil & Fats",
      icon: "public/cook/oils.png",
      items: ["olive oil", "palm oil", "vegetable oil", "coconut oil", "pork fat", "cacao butter", "flaxseed oil", "beef fat", "shea butter", "castor oil", "jojoba oil", "cotton seed oil"]
    },
    {
      title: "Legumes",
      icon: "public/cook/Legumes.png",
      items: ["red beans", "white beans", "black beans", "soy beans", "koki beans", "peas", "green beans"]
    },
    {
      title: "Fruits",
      icon: "public/cook/fruits.png",
      items: ["lemon", "lime", "apple", "banana", "orange", "grapes", "pineapple", "mango", "peach", "coconut", "pear", "watermelon", "plum", "mandarine", "pawpaw", "tangerine", "guava", "adam fruit"]
    },
    {
      title: "Berries",
      icon: "public/cook/berries.png",
      items: ["strawberries", "cherry", "raspbery", "raisens"]
    },
    {
      title: "Nuts & Seeds",
      icon: "public/cook/seeds.png",
      items: ["egusi", "groundnuts", "palm nut", "ogbono"]
    },
    {
      title: "Diary & Eggs",
      icon: "/cook/dairy_no_cheese.png",
      items: ["butter", "milk", "sour cream", "yogurt", "sweetened condensed milk", "Margarine", "ice cream", "milk powder", "fried eggs", "cheese"]
    },
    {
      title: "Meat",
      icon: "public/cook/meats.png",
      items: ["cow meat", "pork meat", "canda", "Bush meat", "goat meat", "lamb meat", "towel", "heart", "intestines", "meat balls"]
    },
    {
      title: "Poultry",
      icon: "public/cook/game_and_fowl.png",
      items: ["cooked chicken", "agri fowl", "country fowl", "chicken breast", "chicken thigh/laps"]
    },
    {
      title: "Fish",
      icon: "/cook/fish.png",
      items: ["bar fish", "mud fish", "carp", "smoked fish", "mbonga", "cat fish", "tilapia", "sardines", "caviar", "mackerel", "crayfish", "prawns", "shrimps", "crab"]
    },
    {
      title: "Herbs & Spices",
      icon: "public/cook/spices.png",
      items: ["cilantro", "ginger", "garlic", "nutmeg", "thyme", "tumeric", "bep bep", "white peper", "njansang", "country onion", "feuil de lorie", "mint", "noix de muscard", "curry powder", "habanero peper", "ojong leaf", "mbongo spice", "black peper"]
    },
    {
      title: "Seasonings",
      icon: "public/cook seasonings.png",
      items: ["maggi cube", "maggi crevette", "chicken seasoning", "pork seasoning", "meat seasoning", "ajinomoto", "stew seasoning", "vegetable seasoning"]
    },
    {
      title: "Baking / Pastries",
      icon: "public/cook/baking_and_grains.png",
      items: ["flour", "vanilla", "baking powder", "baking soda", "cornstarch", "yeast", "brown sugar", "honey", "sugar"]
    },
    {
      title: "Grains & Cereals",
      icon: "public/cook/baking_flours.png",
      items: ["oats", "white rice", "Brown rice", "long grain rice", "Basmati", "corn", "Ndop rice", "millet"]
    },
    {
      title: "Wine, Beer & Spirits",
      icon: "public/cook/alcohol.png",
      items: ["red wine", "white wine", "whisky", "beer", "champagne", "palm wine"]
    }
  ];

  // Filter categories based on search query
  const filteredCategories = categories
    .map(cat => ({
      ...cat,
      items: cat.items.filter(item => 
        item.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(cat => cat.items.length > 0);

  return (
    <nav className="sidebar">
      <div className="pantry">
        <div className="head">
          <div className="menu">
            <img
              id="hamburger-main"
              src="public/svg/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
              alt="Show My Selected Ingredients"
              width="28"
              height="28"
              onClick={() => setShowSelectedOverlay(true)}
              style={{ cursor: 'pointer' }}
            />
          </div>

          <div className="you">
            <h2>Pantry</h2>
            <h5>You have {ingredientCount} Ingredients</h5>
          </div>

          <div className="logo">
            <img
              src="public/svg/sort_by_alpha_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
              alt="Sort A-Z"
              width="28"
              height="28"
            />
            <div className="more-trigger">
              <img
                src="public/svg/more_vert_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
                alt="More"
                width="28"
                height="28"
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                style={{ cursor: 'pointer' }}
              />
              {showMoreMenu && (
                <div className="more-menu">
                  <button onClick={() => { removeAllIngredients(); setShowMoreMenu(false); }}>
                    Remove all ingredients
                  </button>
                  <button onClick={() => { copyIngredients(); setShowMoreMenu(false); }}>
                    Copy ingredients to clipboard
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Bar - Now Fully Functional */}
        <div className="search">
          <img
            src="public/svg/search_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
            alt="Search"
            width="20"
            height="20"
          />
          <input
            type="search"
            className="search-p"
            placeholder="add / remove / paste ingredient..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="categories">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((cat, idx) => (
            <div key={idx} className="ingredients glass">
              <div className="grade">
                <img src={cat.icon} className="icons" alt={cat.title} />
                <h3>{cat.title}</h3>
                <img
                  src="public/svg/arrow_drop_down_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
                  alt="Expand"
                  className="drop"
                />
              </div>
              <hr />
              <div className="buttons">
                {cat.items.map((item) => (
                  <button
                    key={item}
                    className={`tag ${selectedIngredients.includes(item.toLowerCase()) ? 'selected' : ''}`}
                    onClick={() => toggleIngredient(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem 1rem', fontStyle: 'italic' }}>
            No ingredients found for "{searchQuery}"
          </p>
        )}
        <button className="tag1">Suggest ingredient</button>
      </div>

      {/* Selected Ingredients Overlay */}
      {showSelectedOverlay && (
        <div className="selected-overlay" ref={overlayRef}>
          <div className="selected-header">
            <img
              id="hamburger-back"
              src="public/svg/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
              alt="Close"
              width="28"
              height="28"
              onClick={() => setShowSelectedOverlay(false)}
              style={{ cursor: 'pointer', transform: 'rotate(180deg)' }}
            />
            <div>
              <h2>My Pantry</h2>
              <h5>{ingredientCount} ingredient{ingredientCount !== 1 ? 's' : ''}</h5>
            </div>
          </div>

          <div className="selected-list">
            {selectedIngredients.length === 0 ? (
              <p className="empty-text">No ingredients selected yet.</p>
            ) : (
              selectedIngredients.map((ing) => (
                <div key={ing} className="selected-tag">
                  <span>{ing}</span>
                  <button
                    className="remove-btn"
                    onClick={() => toggleIngredient(ing)}
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>

          {selectedIngredients.length > 0 && (
            <div className="selected-actions">
              <button onClick={() => { copyIngredients(); setShowSelectedOverlay(false); }}>
                Copy all
              </button>
              <button className="danger" onClick={() => { removeAllIngredients(); setShowSelectedOverlay(false); }}>
                Clear all
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Sidebar;