from extensions import db
from models.book import Category

#This file replenishes the Category list every time the database is set up anew

def seed_categories():
    categories = ["Science", "History", "Biography", "Comic", "Thriller", "Fantasy", "Mystery", "Horror", "Fiction"]
    
    for cat_name in categories:
        existing_cat = Category.query.filter_by(name=cat_name).first() #Checking if category already exists 
            
        if not existing_cat:
            new_cat = Category(name=cat_name)
            db.session.add(new_cat)
        
    db.session.commit()
    print("Database seeding complete!")

