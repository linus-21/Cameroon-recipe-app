export const commonSubstitutions = {
  // Cameroonian / West African focused + general
  "Palm Oil": ["Vegetable oil", "Sunflower oil", "Groundnut oil", "Coconut oil (milder flavor)"],
  "Red Oil": ["Vegetable oil", "Sunflower oil", "Groundnut oil"],
  "Bitterleaf": ["Spinach", "Waterleaf", "Collard greens", "Kale (slightly more bitter)"],
  "Ndolé leaves": ["Spinach", "Bitterleaf substitute: spinach + extra ground crayfish"],
  "Waterleaf": ["Spinach", "Amaranth leaves", "Lamb's quarters"],
  "Eru": ["Okazi leaf", "Spinach + pumpkin leaves mix"],
  "Groundnut": ["Peanuts", "Peanut butter (smooth, for soup base)"],
  "Maggi Cube": ["Chicken bouillon cube", "Beef bouillon", "Salt + soy sauce + garlic powder"],
  "Crayfish (dried)": ["Shrimp powder", "Fish sauce (small amount)", "Anchovy paste"],
  "Habanero pepper": ["Scotch bonnet", "Bird's eye chili", "Jalapeño (milder)"],
  "Plantain (ripe)": ["Banana (very ripe)", "Sweet potato"],
  "Fufu (corn)": ["Pounded yam", "Cassava fufu", "Semolina + tapioca mix"],
  "Water fufu": ["Cassava flour + water dough", "Yam fufu"],
  "Cocoyam": ["Taro", "Potato + cornstarch thickener"],
  "Bush meat": ["Beef", "Lamb", "Goat meat", "Chicken thighs (for richness)"],
  // General fallbacks
  "Onion": ["Shallot", "Leek", "Green onion (white part)"],
  "Garlic": ["Garlic powder (1 clove = ⅛ tsp)"],
  "Ginger": ["Ground ginger (1 tsp fresh = ¼ tsp ground)"],
  "Tomato": ["Canned tomatoes", "Tomato paste + water"],
};

export function getSubstitutions(ingredient) {
  // Case insensitive partial match
  const key = Object.keys(commonSubstitutions).find(k =>
    k.toLowerCase().includes(ingredient.toLowerCase()) ||
    ingredient.toLowerCase().includes(k.toLowerCase())
  );
  return key ? commonSubstitutions[key] : ["No common substitute found – try similar category"];
}