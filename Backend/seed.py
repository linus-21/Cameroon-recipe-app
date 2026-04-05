import pandas as pd
from app import app
from extensions import db
from models import Recipe, Ingredient, Recipe_ingredient

def seed_database():
    with app.app_context():
        print("--- Starting Unified Seeding Process ---")
        
        # 1. Reset Database
        db.drop_all()
        db.create_all()
        print("Database tables recreated.")

        # 2. Load Ingredients
        ing_df = pd.read_csv('ingredients.csv')
        ing_df = ing_df.where(pd.notnull(ing_df), None)
        
        for _, row in ing_df.iterrows():
            new_ing = Ingredient(
                ingredient_id=row.get('ingredient_id'),
                name=str(row['name']).strip(),
                nom=row.get('nom'),
                alt_name=row.get('alt_name'),
                category=row.get('category'),
                category_fr=row.get('category_fr'),
                is_common=row.get('is_common')
            )
            db.session.add(new_ing)
        print(f"Added {len(ing_df)} ingredients.")

        # 3. Load Recipes
        rec_df = pd.read_csv('recipes.csv')
        rec_df = rec_df.where(pd.notnull(rec_df), None)

        for _, row in rec_df.iterrows():
            new_rec = Recipe(
                recipe_id=row.get('recipe_id'),
                title=str(row['title']).strip(),
                title_fr=row.get('title_fr'),
                core_type=row.get('core_type'),
                meal_time=row.get('meal_time'),
                accompaniment_tag=row.get('accompaniment_tag'),
                prep_time=row.get('prep_time'),
                cook_time=row.get('cook_time'),
                serving_size=row.get('serving_size'),
                cuisine=row.get('cuisine'),
                instructions=row.get('instructions'),
                instructions_fr=row.get('instructions_fr')
            )
            db.session.add(new_rec)
        
        db.session.commit()
        print(f"Added {len(rec_df)} recipes.")

        # 4. Create Links using recipe_id and ingredient_id (correct way)
        print("Linking recipes to ingredients using IDs...")
        links_df = pd.read_csv('recipe_ingredients.csv')
        
        links_count = 0
        for _, row in links_df.iterrows():
            new_link = Recipe_ingredient(
                link_id=row.get('link_id'),
                recipe_id=row['recipe_id'],
                ingredient_id=row['ingredient_id'],
                quantity=row.get('quantity'),
                unit=row.get('unit'),
                is_critical=row.get('is_critical')
            )
            db.session.add(new_link)
            links_count += 1
        
        db.session.commit()
        print(f"Successfully created {links_count} links between recipes and ingredients!")

if __name__ == "__main__":
    seed_database()