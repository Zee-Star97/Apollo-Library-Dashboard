from extensions import db

#Creating a model for Book Categories
class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True)

#Creating a model for Books, including the 'category_id' foreign key
class Book(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100))
    author = db.Column(db.String(100))
    category_name = db.Column(db.Integer, db.ForeignKey('category.name'))
