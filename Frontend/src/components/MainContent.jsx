// src/components/MainContent.jsx
import React, { useState, useEffect } from "react";

function MainContent({
  recipeCount,
  selectedIngredients,
  toggleIngredient,
  toggleTheme,
  recipes,
  loading,
  openModal,
  selectedRecipe,
  closeModal,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const hasIngredients = selectedIngredients.length > 0;

  // Filter recipes by search query
  const filteredRecipes = recipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ESC key to close modal
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [closeModal]);

  return (
    <main className="main">
      <div className="heading">
        <div className="title">
          <h2><i>Kmer Recipes</i></h2>
          <h5>You can make {recipeCount} recipes</h5>
        </div>

        <div className="profile">
          <img 
            src="public/svg/account_box_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" 
            alt="Profile" 
            width="36" 
            height="36" 
          />
          <img 
            src="public/svg/g_translate_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" 
            alt="Language selector" 
            width="36" 
            height="36" 
          />
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title="Toggle dark/light mode"
          >
            {document.documentElement.classList.contains("light-mode") ? "🌙" : "☀️"}
          </button>
        </div>
      </div>

      {/* Main Search Bar - Now Fully Functional */}
      <div className="search1">
        <img 
          src="public/svg/search_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" 
          alt="Search icon" 
          width="22" 
          height="22" 
        />
        <input
          type="search"
          className="search-p"
          placeholder="Find Recipes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Finding matching recipes...</p>
          </div>
        ) : hasIngredients ? (
          filteredRecipes.length === 0 ? (
            <div className="empty-results">
              <h3>No matching recipes found</h3>
              <p>Try adding more common ingredients like palm oil, Maggi, onion, salt, rice, or eru.</p>
            </div>
          ) : (
            <div className="recipes-grid">
              {filteredRecipes.map((recipe) => (
                <div
                  key={recipe.id || recipe.title}
                  className="recipe-card glass"
                  onClick={() => openModal(recipe)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") openModal(recipe);
                  }}
                >
                  <div className="image-container">
                    <img
                      src={recipe.image || "/images/poulet-dg.jfif"}
                      alt={recipe.title}
                      loading="lazy"
                      onError={(e) => {
                        console.log("Recipe image failed for:", recipe.title);
                        e.target.src = "https://via.placeholder.com/300x200/cccccc/666666?text=No+Image";
                      }}
                    />
                    {recipe.missing_ingredients?.length > 0 && (
                      <div className="missing-badge">
                        {recipe.missing_ingredients.length} missing
                      </div>
                    )}
                  </div>

                  <div className="content">
                    <h2 className="title">{recipe.title}</h2>
                    <p>{recipe.description || "No description available"}</p>

                    <p className="match">
                      Match: <strong>{recipe.match_percentage}%</strong>
                    </p>

                    {recipe.missing_ingredients?.length > 0 ? (
                      <div className="missing-section">
                        <h3>Missing :</h3>
                        <p className="missing">
                          {recipe.missing_ingredients.join(', ')}
                        </p>
                      </div>
                    ) : (
                      <p className="perfect-match">✓ Perfect match!</p>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(recipe);
                      }}
                    >
                      Show More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          /* Empty State - Your Design */
          <div className="content1">
            <div className="div">
              <img 
                src="public/svg/empty-state-icon.png" 
                alt="Empty state illustration" 
              />
            </div>
            <div className="p1">
              <p>Add your ingredient to get started</p>
              <p>Every ingredient you add unlocks more recipes</p>
            </div>
            <p className="p2">You can make {recipeCount} recipes</p>
            <h3>Do you have?</h3>
            <div className="buttons2">
              {["Bread", "Beans", "Red oil", "mbonga", "groundnuts", "Eggs", "vegetable Oil", "Tomatoes", "greenspice"].map((ing) => (
                <button
                  key={ing}
                  className={`tag ${selectedIngredients.includes(ing.toLowerCase()) ? "selected" : ""}`}
                  onClick={() => toggleIngredient(ing)}
                >
                  {ing}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Modal */}
        {selectedRecipe && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>×</button>
              <h2>{selectedRecipe.title}</h2>
              <p className="modal-meta">
                Match: <strong>{selectedRecipe.match_percentage}%</strong>
              </p>

              {selectedRecipe.missing_ingredients?.length > 0 && (
                <div className="modal-missing">
                  <h4>Missing ingredients:</h4>
                  <ul>
                    {selectedRecipe.missing_ingredients.map((ing) => <li key={ing}>{ing}</li>)}
                  </ul>
                </div>
              )}

              <div className="modal-description">
                <h4>Description:</h4>
                <p>{selectedRecipe.description || "No detailed instructions available."}</p>
              </div>

              <button
                className="cook-btn"
                onClick={() => {
                  if (selectedRecipe.external_url) {
                    window.open(selectedRecipe.external_url, "_blank");
                  } else {
                    alert("No external recipe link available yet.");
                  }
                }}
              >
                Let's Cook !!
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default MainContent;