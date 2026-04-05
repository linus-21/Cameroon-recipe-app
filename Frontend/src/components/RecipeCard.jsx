import React from 'react';

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div className="recipe-card" onClick={() => onClick(recipe.external_url)}>
      <div className="recipe-image">
        <img src={recipe.image} alt={recipe.title} />
        {recipe.missing_ingredients.length > 0 && (
          <div className="missing-badge">
            {recipe.missing_ingredients.length} missing
          </div>
        )}
      </div>
      <div className="image-container">
             <img
               src={recipe.image || "/images/pouletdg.jfif"}
               alt={recipe.title}
               loading="lazy"
               />
         </div>
      <div className="recipe-content">
        <h3 className="recipe-title">{recipe.title}</h3>
        
        <p className="recipe-description">
          {recipe.description}
        </p>

        <div className="recipe-meta">
          <span className="match-percentage">
            {recipe.match_percentage}% Match
          </span>
          <span className="time">{recipe.time} min</span>
          <span className="servings">{recipe.servings} servings</span>
        </div>

        {recipe.missing_ingredients.length > 0 && (
          <div className="missing-ingredients">
            Missing: <span>{recipe.missing_ingredients.join(', ')}</span>
          </div>
        )}

        <button className="view-recipe-btn">
          View Full Recipe →
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;