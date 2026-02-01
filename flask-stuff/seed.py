from extensions import db
from models.book import Category, Book

#This file replenishes the Category and Book lists every time the database is set up anew

def seed_categories():
    categories = ["Science", "History", "Biography", "Comic", "Thriller", "Fantasy", "Mystery", "Horror", "Fiction"]
    
    for cat_name in categories:
        existing_cat = Category.query.filter_by(name=cat_name).first() #Checking if category already exists 
            
        if not existing_cat:
            new_cat = Category(name=cat_name)
            db.session.add(new_cat)
        
    db.session.commit()


def seed_books():
    book_titles = ["Internment", "Lord Loss", "Long Lankin", "An Elephant in the Garden", "War Horse"]
    book_authors = ["Samira Ahmed", "Darren Shan", "Lindsey Barraclough", "Michael Morpurgo", "Michael Morpurgo"]
    book_categories = ["Dystopian", "Horror", "Horror", "Fiction", "Historical Fiction"]
    
    for title, author, category in zip(book_titles, book_authors, book_categories):
        
        # 1. Check if the book already exists using the current 'name' variable
        existing_book = Book.query.filter_by(title=title, author=author).first()

        if not existing_book:
            # 2. Create the new book with all its attributes
            new_book = Book(
                title=title, 
                author=author, 
                category_name=category
            )
            db.session.add(new_book)
        
    db.session.commit()

