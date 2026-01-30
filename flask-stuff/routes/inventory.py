from flask import Blueprint, request, jsonify
from extensions import db
from models.book import Book
from flask_jwt_extended import jwt_required, get_jwt, get_jwt_identity
from .auth import log_activity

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
    tags:
      - Inventory
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: 'Header token required for access. Format: Bearer (token)'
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
                category:
                  type: string
        401:
            description: Unauthorised Access.
    """
    book_id = request.args.get('id') #Checking to see if a book ID is provided

    #If a book ID is provided, that book's details are returned
    if book_id:
        book = Book.query.get(book_id)
        if book:
            return jsonify([{'id': book.id, 'title': book.title, 'author': book.author, 'category': book.category_name}])
        return jsonify([]), 200
    
    #If a specific ID is not provided, all books are returned
    books = Book.query.all()
    return jsonify([{'id': b.id, 'title': b.title, 'author': b.author, 'category': b.category_name} for b in books])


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
        description: 'Header token required for access. Format: Bearer (token)'
      - name: body
        in: body
        required: true
        schema:
          id: BookData
          required:
            - title
            - author
            - category_name
          properties:
            title:
              type: string
              description: The title of the book.
              example: "An Elephant in the Garden"
            author:
              type: string
              description: The author of the book.
              example: "Michael Morpurgo"
            category_name:
              type: string
              description: The category this book belongs to.
              example: "Fiction"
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
      401:
        description: Unauthorised Access - Invalid or missing JWT token
    """
    #Validating role
    claims = get_jwt()
    if claims.get('role') != 'librarian':
        return jsonify(message='Forbidden'), 403
    
    #Adding book to database
    data = request.get_json()
    book = Book(title=data['title'], author=data['author'], category_name=data['category_name'])
    db.session.add(book)
    db.session.commit()

    #Logging user action
    user_id = get_jwt_identity()
    log_activity(user_id, "User added a book.")
    return jsonify(message='Book added'), 201


#Creating a route to delete books
@inventory_bp.route('/books/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_book(id):
    """
    Delete a book from the inventory
    ---
    tags:
      - Inventory
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: 'Header token required for access. Format: Bearer (token)'
      - name: id
        in: path
        type: integer
        required: true
        description: The ID of the book to delete
    responses:
      200:
        description: Book deleted successfully
        schema:
          properties:
            message:
              type: string
              example: "Book 123 deleted successfully"
      403:
        description: Forbidden - User does not have librarian role
      404:
        description: Book not found
        schema:
          properties:
            message:
              type: string
              example: "Book not found"
      500:
        description: Internal server error
      401:
        description: Unauthorised Access - Invalid or missing JWT token
    """
    #Validating role
    claims = get_jwt()
    if claims.get('role') != 'librarian':
        return jsonify(message='Forbidden'), 403
    
    #Validating book
    book = Book.query.get(id)
    if not book:
        return jsonify({"message": "Book not found"}), 404
    
    
    try:
        #Deleting book from database
        db.session.delete(book)
        db.session.commit()

        #Logging user action before returning success
        user_id = get_jwt_identity()
        log_activity(user_id, "User deleted a book.")
        return jsonify({"message": f"Book {id} deleted successfully"}), 200
    
    except Exception as e:
        #Reversing changes if error encountered
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


#Creating a route to update an existing book
@inventory_bp.route('/books/<int:id>', methods=['PUT'])
@jwt_required()
def update_book(id):
    """
    Update an existing book in the inventory.
    ---
    tags:
      - Inventory
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: 'Header token required for access. Format: Bearer (token)'
      - name: id
        in: path
        type: integer
        required: true
        description: The ID of the book to update
      - name: body
        in: body
        required: true
        schema:
          id: UpdateBookData
          properties:
            title:
              type: string
              example: "An Elephant in the Garden"
            author:
              type: string
              example: "Michael Morpurgo"
            category_name:
              type: string
              example: "Fiction"
    responses:
      200:
        description: Book updated successfully
        schema:
          properties:
            message:
              type: string
              example: "Book 123 updated successfully"
      403:
        description: Forbidden - user does not have librarian role
      404:
        description: Book was not found
        schema:
          properties:
            message:
              type: string
              example: "Book not found"
      401:
        description: Invalid or missing JWT token
      500:
        description: Internal server error
    """
    #Validating role
    claims = get_jwt()
    if claims.get('role') != 'librarian':
        return jsonify(message='Forbidden'), 403
    
    #Validating book
    book = Book.query.get(id)
    if not book:
        return jsonify(message='Book not found'), 404
    data = request.get_json()

    #Recording book data
    book.title = data.get('title', book.title)
    book.author = data.get('author', book.author)
    book.category_name = data.get('category_name', book.category_name)

    try:
        db.session.commit()

        #Logging user action
        user_id = get_jwt_identity()
        log_activity(user_id, "User updated a book.")

        return jsonify(message=f'Book {id} updated successfully'), 200
    
    except Exception as e:
        #Reversing changes if error encountered
        db.session.rollback()
        return jsonify({"error": str(e)}), 500