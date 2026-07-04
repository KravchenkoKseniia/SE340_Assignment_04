const books = [
    // --- Programming ---
    { title: "Clean Code", author: "Robert C. Martin", category: "Programming", price: 35, in_stock: true, published_year: 2008, rating: 4.8 },
    { title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Programming", price: 42, in_stock: true, published_year: 2019, rating: 4.7 },
    { title: "Refactoring", author: "Martin Fowler", category: "Programming", price: 47, in_stock: false, published_year: 2018, rating: 4.6 },
    { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", category: "Programming", price: 55, in_stock: true, published_year: 2017, rating: 4.9 },
    { title: "You Don't Know JS Yet", author: "Kyle Simpson", category: "Programming", price: 28, in_stock: true, published_year: 2020, rating: 4.5 },
    { title: "Rust in Action", author: "Tim McNamara", category: "Programming", price: 49, in_stock: true, published_year: 2021, rating: 4.4 },
    { title: "Go Programming", author: "Alan Donovan", category: "Programming", price: 38, in_stock: false, published_year: 2022, rating: 4.3 },
    { title: "Modern Python", author: "Andrew Hunt", category: "Programming", price: 44, in_stock: true, published_year: 2023, rating: 4.6 },

    // --- Fiction ---
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", price: 15, in_stock: true, published_year: 1925, rating: 4.4 },
    { title: "1984", author: "George Orwell", category: "Fiction", price: 18, in_stock: true, published_year: 1949, rating: 4.7 },
    { title: "Animal Farm", author: "George Orwell", category: "Fiction", price: 14, in_stock: false, published_year: 1945, rating: 4.5 },
    { title: "The Road", author: "Cormac McCarthy", category: "Fiction", price: 20, in_stock: true, published_year: 2006, rating: 4.3 },
    { title: "Normal People", author: "Sally Rooney", category: "Fiction", price: 22, in_stock: true, published_year: 2018, rating: 4.1 },
    { title: "Klara and the Sun", author: "Kazuo Ishiguro", category: "Fiction", price: 26, in_stock: true, published_year: 2021, rating: 4.2 },

    // --- Science ---
    { title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", price: 25, in_stock: true, published_year: 1988, rating: 4.6 },
    { title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", price: 23, in_stock: false, published_year: 1976, rating: 4.5 },
    { title: "Cosmos", author: "Carl Sagan", category: "Science", price: 27, in_stock: true, published_year: 1980, rating: 4.8 },
    { title: "Sapiens", author: "Yuval Noah Harari", category: "Science", price: 32, in_stock: true, published_year: 2011, rating: 4.7 },
    { title: "The Gene", author: "Siddhartha Mukherjee", category: "Science", price: 34, in_stock: true, published_year: 2016, rating: 4.6 },
    { title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson", category: "Science", price: 19, in_stock: true, published_year: 2017, rating: 4.4 },

    // --- History ---
    { title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", price: 24, in_stock: true, published_year: 1997, rating: 4.3 },
    { title: "The Silk Roads", author: "Peter Frankopan", category: "History", price: 29, in_stock: false, published_year: 2015, rating: 4.4 },
    { title: "SPQR", author: "Mary Beard", category: "History", price: 31, in_stock: true, published_year: 2015, rating: 4.2 },
    { title: "The Wright Brothers", author: "David McCullough", category: "History", price: 21, in_stock: true, published_year: 2015, rating: 4.5 },
    { title: "1776", author: "David McCullough", category: "History", price: 17, in_stock: true, published_year: 2005, rating: 4.3 },

    // --- Business ---
    { title: "Zero to One", author: "Peter Thiel", category: "Business", price: 30, in_stock: true, published_year: 2014, rating: 4.5 },
    { title: "The Lean Startup", author: "Eric Ries", category: "Business", price: 28, in_stock: true, published_year: 2011, rating: 4.2 },
    { title: "Good to Great", author: "Jim Collins", category: "Business", price: 33, in_stock: false, published_year: 2001, rating: 4.4 },
    { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Business", price: 36, in_stock: true, published_year: 2011, rating: 4.6 },
    { title: "Atomic Habits", author: "James Clear", category: "Business", price: 27, in_stock: true, published_year: 2018, rating: 4.8 },
    { title: "Deep Work", author: "Cal Newport", category: "Business", price: 25, in_stock: true, published_year: 2016, rating: 4.5 }
];

const newBooks =[
    { title: "Domain-Driven Design", author: "Eric Evans", category: "Programming", price: 52, in_stock: true, published_year: 2003, rating: 4.5 },
    { title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fiction", price: 19, in_stock: true, published_year: 1937, rating: 4.8 },
    { title: "Brief Answers to the Big Questions", author: "Stephen Hawking", category: "Science", price: 24, in_stock: false, published_year: 2018, rating: 4.4 },
    { title: "The Innovators", author: "Walter Isaacson", category: "History", price: 26, in_stock: true, published_year: 2014, rating: 4.3 },
    { title: "Start With Why", author: "Simon Sinek", category: "Business", price: 23, in_stock: true, published_year: 2009, rating: 4.4 }
]

module.exports = { books, newBooks }