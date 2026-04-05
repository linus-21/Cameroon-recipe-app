# app.py
import os
from functools import wraps
from flask import Flask, request, jsonify, abort
from flask_cors import CORS
from flask_admin import Admin
from flask_admin.contrib.sqla import ModelView
from flask_admin.theme import Bootstrap4Theme
from flask_admin.form import ImageUploadField
from werkzeug.utils import secure_filename
from extensions import db
from models import Recipe, Ingredient, Recipe_ingredient

app = Flask(__name__)

# CORS
CORS(app, origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"])

# Config
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:linus@localhost:5432/Food'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'super-secret-key-change-this-in-production'

# Image Upload
app.config['UPLOAD_FOLDER'] = os.path.join('static', 'uploads')
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

db.init_app(app)

# ====================== ADMIN AUTH ======================
def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        auth = request.authorization
        if not auth or auth.username != 'admin' or auth.password != 'kmeradmin123':
            abort(401, description="Unauthorized. Use: admin / kmeradmin123")
        return f(*args, **kwargs)
    return decorated_function

# ====================== RECIPE VIEW WITH IMAGE UPLOAD ======================
class RecipeView(ModelView):
    column_list = ['recipe_id', 'title', 'cuisine', 'image', 'external_url']
    column_searchable_list = ['title', 'title_fr']
    column_filters = ['cuisine', 'meal_time']

    form_columns = [
        'title', 'title_fr', 'description',
        'prep_time', 'cook_time', 'serving_size', 'cuisine',
        'core_type', 'meal_time', 'accompaniment_tag',
        'image', 'external_url'
    ]

    # Image Upload Field
    form_extra_fields = {
        'image': ImageUploadField(
            'Recipe Image',
            base_path=app.config['UPLOAD_FOLDER'],
            thumbnail_size=(300, 200, True),
            namegen=lambda obj, file_data: secure_filename(file_data.filename) if file_data else None
        )
    }

    # Inline ingredients (fixed PK issue)
    inline_models = [(Recipe_ingredient, {
        'form_columns': ['ingredient', 'quantity', 'unit', 'is_critical'],
        'pk': 'link_id'                     # Explicit primary key
    })]

    form_widget_args = {
        'description': {'rows': 10},
    }


# ====================== ADMIN SETUP ======================
admin = Admin(
    app,
    name='Kmer Recipes Admin Panel',
    theme=Bootstrap4Theme(),
    url='/admin'
)

admin.add_view(ModelView(Ingredient, db.session))
admin.add_view(RecipeView(Recipe, db.session))
admin.add_view(ModelView(Recipe_ingredient, db.session))

# ====================== ROUTES ======================
@app.route("/")
def home():
    return """
    <h1>Kmer Recipes API is running!</h1>
    <p><strong>Admin Panel:</strong> <a href='/admin'>http://localhost:5000/admin</a></p>
    <p>Login → <strong>admin / kmeradmin123</strong></p>
    """

@app.route("/search", methods=["POST"])
def search_recipes():
    data = request.get_json()
    user_ingredient_names = data.get("ingredients", []) if data else []

    if not user_ingredient_names:
        return jsonify([]), 200

    user_ingredients = Ingredient.query.filter(Ingredient.name.in_(user_ingredient_names)).all()
    user_ingredient_ids = {ing.ingredient_id for ing in user_ingredients}

    results = []
    for recipe in Recipe.query.all():
        recipe_links = getattr(recipe, 'recipe_links', [])
        recipe_ingredient_ids = {link.ingredient_id for link in recipe_links}

        if not recipe_ingredient_ids:
            continue

        matched = recipe_ingredient_ids.intersection(user_ingredient_ids)
        match_percentage = (len(matched) / len(recipe_ingredient_ids)) * 100

        if match_percentage >= 30:
            missing_names = [link.ingredient.name for link in recipe_links 
                             if link.ingredient_id not in user_ingredient_ids]

            results.append({
                "id": recipe.recipe_id,
                "title": recipe.title,
                "description": recipe.description or "No short description available yet.",
                "match_percentage": round(match_percentage, 1),
                "missing_ingredients": missing_names,
                "time": 30,
                "servings": recipe.serving_size or 4,
                "image": recipe.image or f"https://picsum.photos/id/{recipe.recipe_id % 100}/300/200",
                "external_url": recipe.external_url or f"https://example.com/recipe/{recipe.recipe_id}"
            })

    results.sort(key=lambda x: -x["match_percentage"])
    return jsonify(results)

if __name__ == "__main__":
    print("🚀 Backend running on http://localhost:5000")
    print("Admin Panel: http://localhost:5000/admin")
    app.run(debug=True, port=5000)