
#Creating the first function to list current books
@inventory_bp.route('/books', methods=['GET'])
@jwt_required()
def list_books():
    books = Book.query.all()
    return jsonify([{'id': b.id, 'title': b.title, 'author': b.author} for b in books])


#Creating another function to add books to the inventory
@inventory_bp.route('/books', methods=['POST'])
@jwt_required()
def add_book():
    identity = get_jwt_identity()
    if identity['role'] != 'librarian':
        return jsonify(message='Forbidden'), 403
    data = request.get_json()
    book = Book(title=data['title'], author=data['author'], category_id=data['category_id'])
    db.session.add(book)
    db.session.commit()
    return jsonify(message='Book added'), 201
