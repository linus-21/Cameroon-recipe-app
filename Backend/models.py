# models.py
from extensions import db

class Ingredient(db.Model):
    __tablename__ = 'ingredients'
    
    ingredient_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), unique=True, nullable=False)
    nom = db.Column(db.String(100))
    alt_name = db.Column(db.String(100))
    category = db.Column(db.String(50))
    category_fr = db.Column(db.String(50))
    is_common = db.Column(db.Boolean, default=False)

    def __repr__(self):
        return f'<Ingredient {self.name}>'


class Recipe(db.Model):
    __tablename__ = 'recipes'
    
    recipe_id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    title_fr = db.Column(db.String(200))
    
    prep_time = db.Column(db.Integer)
    cook_time = db.Column(db.Integer)
    serving_size = db.Column(db.Integer)
    cuisine = db.Column(db.String(50))
    core_type = db.Column(db.String(50))
    meal_time = db.Column(db.String(50))
    accompaniment_tag = db.Column(db.String(100))
    description = db.Column(db.Text)
    # New fields for admin + frontend
    image = db.Column(db.String(255))           # e.g. "/static/uploads/poulet-dg.jpg"
    external_url = db.Column(db.String(500))    # Full recipe link

    # Relationship
    recipe_links = db.relationship('Recipe_ingredient', backref='recipe', lazy=True)
     
    def to_dict(self):
        return {
            'id': self.recipe_id,
            'title': self.title,
            'description': self.description or "No description available",   # ← Use this
            'match_percentage': getattr(self, 'match_percentage', 0),
            'missing_ingredients': getattr(self, 'missing_ingredients', []),
            'image': self.image,
            'external_url': self.external_url,
            # remove or keep instructions if you don't want to send full text
        }
    def __repr__(self):
        return f'<Recipe {self.title}>'


class Recipe_ingredient(db.Model):
    __tablename__ = 'recipe_ingredients'
    
    link_id = db.Column(db.Integer, primary_key=True)   # Important: explicit PK
    recipe_id = db.Column(db.Integer, db.ForeignKey('recipes.recipe_id'), nullable=False)
    ingredient_id = db.Column(db.Integer, db.ForeignKey('ingredients.ingredient_id'), nullable=False)
    quantity = db.Column(db.String(50))
    unit = db.Column(db.String(20))
    is_critical = db.Column(db.Boolean, default=False)

    # Relationship to Ingredient
    ingredient = db.relationship('Ingredient', backref='recipe_links')

    def __repr__(self):
        return f'<RecipeIngredient {self.link_id}>'