let books = [
    { id: 1, title: "JavaScript Basics", author: "Bat" },
    { id: 2, title: "Node.js Guide", author: "Sara" },
    { id: 3, title: "React Tutorial", author: "Bold" }
];

// GET /api/v1/books
export const getBooks = (req, res) => {
    const { author } = req.query;

    let result = books;

    if (author) {
        result = books.filter(book =>
            book.author.toLowerCase().includes(author.toLowerCase())
        );
    }

    res.json({
        success: true,
        data: result
    });
};

// GET /api/v1/books/:id
export const getBookById = (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.json({
        success: true,
        data: book
    });
};

// POST /api/v1/books
export const createBook = (req, res) => {
    const { title, author } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title is required"
        });
    }

    const newBook = {
        id: books.length
            ? Math.max(...books.map(b => b.id)) + 1
            : 1,
        title: title.trim(),
        author: author || "Unknown"
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        data: newBook
    });
};

// PUT /api/v1/books/:id
export const updateBook = (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    const { title, author } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title is required"
        });
    }

    book.title = title.trim();
    book.author = author || book.author;

    res.json({
        success: true,
        data: book
    });
};

// DELETE /api/v1/books/:id
export const deleteBook = (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(index, 1)[0];

    res.json({
        success: true,
        message: "Book deleted successfully",
        data: deletedBook
    });
};