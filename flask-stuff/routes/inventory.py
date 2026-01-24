from flask import Blueprint, request, jsonify
from extensions import db
from models.book import Book
from flask_jwt_extended import jwt_required, get_jwt

#Creating a blueprint for inventory routes
inventory_bp = Blueprint('inventory', __name__)

#Creating the first function to list current books
@inventory_bp.route('/books', methods=['GET'])
@jwt_required()
def list_books():
    """
    List all books
    ---
    responses:
        200:
            description: A list of books
            schema:
                type: array
                items:
                    properties:
                        id:
                            type: integer
                        title:
                            type: string
                        author:
                            type: string
    """
    books = Book.query.all()
    return jsonify([{'id': b.id, 'title': b.title, 'author': b.author} for b in books])


#Creating another function to add books to the inventory
@inventory_bp.route('/books', methods=['POST'])
@jwt_required()
def add_book():
    claims = get_jwt()
    if claims.get('role') != 'librarian':
        return jsonify(message='Forbidden'), 403
    data = request.get_json()
    book = Book(title=data['title'], author=data['author'], category_id=data['category_id'])
    db.session.add(book)
    db.session.commit()
    return jsonify(message='Book added'), 201
