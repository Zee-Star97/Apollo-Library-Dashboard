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
    #YAML documentation for flasgger
    """
    List all books
    ---
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: 'Authorization header token required for access. Format: "Authorization: Bearer <token>"'
      - name: id
        in: query
        type: integer
        required: false
        description: The unique ID of the book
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
        401:
            description: Unauthorised Access.
    """
    book_id = request.args.get('id') #Checking to see if a book ID is provided

    #If a book ID is provided, that book's details are returned
    if book_id:
        book = Book.query.get(book_id)
        if book:
            return jsonify([{'id': b.id, 'title': b.title, 'author': b.author} for b in books])
        return jsonify([]), 200
    
    #If a specific ID is not provided, all books are returned
    books = Book.query.all()
    return jsonify([{'id': b.id, 'title': b.title, 'author': b.author} for b in books])


#Creating another function to add books to the inventory
@inventory_bp.route('/books', methods=['POST'])
@jwt_required()
def add_book():
    """
    Create a new book in the inventory.
    ---
    tags:
      - Inventory
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: 'Authorization header token required for access. Format: "Authorization: Bearer <token>"'
      - name: body
        in: body
        required: true
        schema:
          id: BookData
          required:
            - title
            - author
            - category_id
          properties:
            title:
              type: string
              description: The title of the book.
              example: "The Great Gatsby"
            author:
              type: string
              description: The author of the book.
              example: "F. Scott Fitzgerald"
            category_id:
              type: integer
              description: The ID of the category this book belongs to.
              example: 1
    responses:
      201:
        description: Book added successfully
        schema:
          properties:
            message:
              type: string
              example: "Book added"
      403:
        description: Forbidden - User does not have librarian role
        schema:
          properties:
            message:
              type: string
              example: "Forbidden"
      401:
        description: Unauthorized - Invalid or missing JWT token
    """
    claims = get_jwt()
    if claims.get('role') == 'None':
        return jsonify(message='Token not found'), 401
    elif claims.get('role') != 'librarian':
        return jsonify(message='Forbidden'), 403
    data = request.get_json()
    book = Book(title=data['title'], author=data['author'], category_id=data['category_id'])
    db.session.add(book)
    db.session.commit()
    return jsonify(message='Book added'), 201
