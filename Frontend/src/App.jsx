// src/App.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

function App() {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('kmer-theme');
    if (saved) return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showSelectedOverlay, setShowSelectedOverlay] = useState(false);

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-mode');
      root.classList.remove('dark-mode');
    } else {
      root.classList.add('dark-mode');
      root.classList.remove('light-mode');
    }
    localStorage.setItem('kmer-theme', theme);
  }, [theme]);

  // Persist pantry
  useEffect(() => {
    const saved = localStorage.getItem('kmer-pantry');
    if (saved) {
      try {
        setSelectedIngredients(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved pantry:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('kmer-pantry', JSON.stringify(selectedIngredients));
  }, [selectedIngredients]);

  // Fetch recipes when selection changes - FIXED: lowercase normalization
  useEffect(() => {
    if (selectedIngredients.length === 0) {
      setRecipes([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    axios
      .post('http://127.0.0.1:5000/search', { 
        ingredients: selectedIngredients   // already normalized to lowercase
      })
      .then((response) => {
        const sorted = response.data.sort((a, b) => {
          if (b.match_percentage !== a.match_percentage) {
            return b.match_percentage - a.match_percentage;
          }
          return a.missing_ingredients.length - b.missing_ingredients.length;
        });
        setRecipes(sorted);
      })
      .catch((err) => {
        console.error('Recipe fetch failed:', err);
        setRecipes([]);
        // alert('Could not load recipes. Is the backend running?');
      })
      .finally(() => setLoading(false));
  }, [selectedIngredients]);

  // Fixed toggleIngredient - normalizes to lowercase
  const toggleIngredient = (ingredient) => {
    const normalized = ingredient.toLowerCase().trim();
    setSelectedIngredients((prev) =>
      prev.includes(normalized)
        ? prev.filter((i) => i !== normalized)
        : [...prev, normalized]
    );
  };

  const removeAllIngredients = () => setSelectedIngredients([]);

  const copyIngredients = () => {
    if (selectedIngredients.length === 0) {
      alert('No ingredients selected.');
      return;
    }
    navigator.clipboard
      .writeText(selectedIngredients.join(', '))
      .then(() => alert('Copied to clipboard!'))
      .catch(() => alert('Copy failed'));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const recipeCount = Math.min(50 + selectedIngredients.length * 5, 200);

  return (
    <div className={`app ${theme === 'light' ? 'light-mode' : ''}`}>
      <Sidebar
        selectedIngredients={selectedIngredients}
        toggleIngredient={toggleIngredient}
        ingredientCount={selectedIngredients.length}
        removeAllIngredients={removeAllIngredients}
        copyIngredients={copyIngredients}
        showSelectedOverlay={showSelectedOverlay}
        setShowSelectedOverlay={setShowSelectedOverlay}
      />

      <MainContent
        recipeCount={recipeCount}
        selectedIngredients={selectedIngredients}
        toggleIngredient={toggleIngredient}
        toggleTheme={toggleTheme}
        recipes={recipes}
        loading={loading}
        openModal={(recipe) => setSelectedRecipe(recipe)}
        selectedRecipe={selectedRecipe}
        closeModal={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

export default App;