```
/Users/kseniakravcenko/.nvm/versions/node/v24.16.0/bin/node /Users/kseniakravcenko/DataGripProjects/assignment-4/mongodb_assignment.js
Connected successfully to the database server
Database "bookstore" and Collection "books" are created!
Connected successfully to the database server to insert data
31 books inserted
Connected successfully to the database server to create new data
CREATE: 5 new books inserted
Connected successfully to the database server to read data

 - Books in "Programming" category:
[
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46af'),
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    price: 35,
    in_stock: true,
    published_year: 2008,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b0'),
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 42,
    in_stock: true,
    published_year: 2019,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b1'),
    title: 'Refactoring',
    author: 'Martin Fowler',
    category: 'Programming',
    price: 47,
    in_stock: false,
    published_year: 2018,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b2'),
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Programming',
    price: 55,
    in_stock: true,
    published_year: 2017,
    rating: 4.9
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b3'),
    title: "You Don't Know JS Yet",
    author: 'Kyle Simpson',
    category: 'Programming',
    price: 28,
    in_stock: true,
    published_year: 2020,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b4'),
    title: 'Rust in Action',
    author: 'Tim McNamara',
    category: 'Programming',
    price: 49,
    in_stock: true,
    published_year: 2021,
    rating: 4.4
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b5'),
    title: 'Go Programming',
    author: 'Alan Donovan',
    category: 'Programming',
    price: 38,
    in_stock: false,
    published_year: 2022,
    rating: 4.3
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b6'),
    title: 'Modern Python',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 44,
    in_stock: true,
    published_year: 2023,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46ce'),
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    category: 'Programming',
    price: 52,
    in_stock: true,
    published_year: 2003,
    rating: 4.5
  }
]

 - Books published after 2015:
[
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b0'),
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 42,
    in_stock: true,
    published_year: 2019,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b1'),
    title: 'Refactoring',
    author: 'Martin Fowler',
    category: 'Programming',
    price: 47,
    in_stock: false,
    published_year: 2018,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b2'),
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Programming',
    price: 55,
    in_stock: true,
    published_year: 2017,
    rating: 4.9
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b3'),
    title: "You Don't Know JS Yet",
    author: 'Kyle Simpson',
    category: 'Programming',
    price: 28,
    in_stock: true,
    published_year: 2020,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b4'),
    title: 'Rust in Action',
    author: 'Tim McNamara',
    category: 'Programming',
    price: 49,
    in_stock: true,
    published_year: 2021,
    rating: 4.4
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b5'),
    title: 'Go Programming',
    author: 'Alan Donovan',
    category: 'Programming',
    price: 38,
    in_stock: false,
    published_year: 2022,
    rating: 4.3
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b6'),
    title: 'Modern Python',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 44,
    in_stock: true,
    published_year: 2023,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bb'),
    title: 'Normal People',
    author: 'Sally Rooney',
    category: 'Fiction',
    price: 22,
    in_stock: true,
    published_year: 2018,
    rating: 4.1
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bc'),
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    category: 'Fiction',
    price: 26,
    in_stock: true,
    published_year: 2021,
    rating: 4.2
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c1'),
    title: 'The Gene',
    author: 'Siddhartha Mukherjee',
    category: 'Science',
    price: 34,
    in_stock: true,
    published_year: 2016,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c2'),
    title: 'Astrophysics for People in a Hurry',
    author: 'Neil deGrasse Tyson',
    category: 'Science',
    price: 19,
    in_stock: true,
    published_year: 2017,
    rating: 4.4
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cc'),
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Business',
    price: 27,
    in_stock: true,
    published_year: 2018,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cd'),
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Business',
    price: 25,
    in_stock: true,
    published_year: 2016,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46d0'),
    title: 'Brief Answers to the Big Questions',
    author: 'Stephen Hawking',
    category: 'Science',
    price: 24,
    in_stock: false,
    published_year: 2018,
    rating: 4.4
  }
]

 - Books priced above $40:
[
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b0'),
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 42,
    in_stock: true,
    published_year: 2019,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b1'),
    title: 'Refactoring',
    author: 'Martin Fowler',
    category: 'Programming',
    price: 47,
    in_stock: false,
    published_year: 2018,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b2'),
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Programming',
    price: 55,
    in_stock: true,
    published_year: 2017,
    rating: 4.9
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b4'),
    title: 'Rust in Action',
    author: 'Tim McNamara',
    category: 'Programming',
    price: 49,
    in_stock: true,
    published_year: 2021,
    rating: 4.4
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b6'),
    title: 'Modern Python',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 44,
    in_stock: true,
    published_year: 2023,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46ce'),
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    category: 'Programming',
    price: 52,
    in_stock: true,
    published_year: 2003,
    rating: 4.5
  }
]

 - Books currently in stock:
[
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46af'),
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    price: 35,
    in_stock: true,
    published_year: 2008,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b0'),
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 42,
    in_stock: true,
    published_year: 2019,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b2'),
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Programming',
    price: 55,
    in_stock: true,
    published_year: 2017,
    rating: 4.9
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b3'),
    title: "You Don't Know JS Yet",
    author: 'Kyle Simpson',
    category: 'Programming',
    price: 28,
    in_stock: true,
    published_year: 2020,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b4'),
    title: 'Rust in Action',
    author: 'Tim McNamara',
    category: 'Programming',
    price: 49,
    in_stock: true,
    published_year: 2021,
    rating: 4.4
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b6'),
    title: 'Modern Python',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 44,
    in_stock: true,
    published_year: 2023,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b7'),
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    price: 15,
    in_stock: true,
    published_year: 1925,
    rating: 4.4
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b8'),
    title: '1984',
    author: 'George Orwell',
    category: 'Fiction',
    price: 18,
    in_stock: true,
    published_year: 1949,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46ba'),
    title: 'The Road',
    author: 'Cormac McCarthy',
    category: 'Fiction',
    price: 20,
    in_stock: true,
    published_year: 2006,
    rating: 4.3
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bb'),
    title: 'Normal People',
    author: 'Sally Rooney',
    category: 'Fiction',
    price: 22,
    in_stock: true,
    published_year: 2018,
    rating: 4.1
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bc'),
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    category: 'Fiction',
    price: 26,
    in_stock: true,
    published_year: 2021,
    rating: 4.2
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bd'),
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'Science',
    price: 25,
    in_stock: true,
    published_year: 1988,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bf'),
    title: 'Cosmos',
    author: 'Carl Sagan',
    category: 'Science',
    price: 27,
    in_stock: true,
    published_year: 1980,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c0'),
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'Science',
    price: 32,
    in_stock: true,
    published_year: 2011,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c1'),
    title: 'The Gene',
    author: 'Siddhartha Mukherjee',
    category: 'Science',
    price: 34,
    in_stock: true,
    published_year: 2016,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c2'),
    title: 'Astrophysics for People in a Hurry',
    author: 'Neil deGrasse Tyson',
    category: 'Science',
    price: 19,
    in_stock: true,
    published_year: 2017,
    rating: 4.4
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c3'),
    title: 'Guns, Germs, and Steel',
    author: 'Jared Diamond',
    category: 'History',
    price: 24,
    in_stock: true,
    published_year: 1997,
    rating: 4.3
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c5'),
    title: 'SPQR',
    author: 'Mary Beard',
    category: 'History',
    price: 31,
    in_stock: true,
    published_year: 2015,
    rating: 4.2
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c6'),
    title: 'The Wright Brothers',
    author: 'David McCullough',
    category: 'History',
    price: 21,
    in_stock: true,
    published_year: 2015,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c7'),
    title: '1776',
    author: 'David McCullough',
    category: 'History',
    price: 17,
    in_stock: true,
    published_year: 2005,
    rating: 4.3
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c8'),
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Business',
    price: 30,
    in_stock: true,
    published_year: 2014,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c9'),
    title: 'The Lean Startup',
    author: 'Eric Ries',
    category: 'Business',
    price: 28,
    in_stock: true,
    published_year: 2011,
    rating: 4.2
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cb'),
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    category: 'Business',
    price: 36,
    in_stock: true,
    published_year: 2011,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cc'),
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Business',
    price: 27,
    in_stock: true,
    published_year: 2018,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cd'),
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Business',
    price: 25,
    in_stock: true,
    published_year: 2016,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46ce'),
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    category: 'Programming',
    price: 52,
    in_stock: true,
    published_year: 2003,
    rating: 4.5
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cf'),
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    category: 'Fiction',
    price: 19,
    in_stock: true,
    published_year: 1937,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46d1'),
    title: 'The Innovators',
    author: 'Walter Isaacson',
    category: 'History',
    price: 26,
    in_stock: true,
    published_year: 2014,
    rating: 4.3
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46d2'),
    title: 'Start With Why',
    author: 'Simon Sinek',
    category: 'Business',
    price: 23,
    in_stock: true,
    published_year: 2009,
    rating: 4.4
  }
]

 - Books written by George Orwell:
[
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b8'),
    title: '1984',
    author: 'George Orwell',
    category: 'Fiction',
    price: 18,
    in_stock: true,
    published_year: 1949,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b9'),
    title: 'Animal Farm',
    author: 'George Orwell',
    category: 'Fiction',
    price: 14,
    in_stock: false,
    published_year: 1945,
    rating: 4.5
  }
]

 - Books with rating greater than 4.5:
[
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46af'),
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    price: 35,
    in_stock: true,
    published_year: 2008,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b0'),
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 42,
    in_stock: true,
    published_year: 2019,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b1'),
    title: 'Refactoring',
    author: 'Martin Fowler',
    category: 'Programming',
    price: 47,
    in_stock: false,
    published_year: 2018,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b2'),
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Programming',
    price: 55,
    in_stock: true,
    published_year: 2017,
    rating: 4.9
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b6'),
    title: 'Modern Python',
    author: 'Andrew Hunt',
    category: 'Programming',
    price: 44,
    in_stock: true,
    published_year: 2023,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46b8'),
    title: '1984',
    author: 'George Orwell',
    category: 'Fiction',
    price: 18,
    in_stock: true,
    published_year: 1949,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bd'),
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'Science',
    price: 25,
    in_stock: true,
    published_year: 1988,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46bf'),
    title: 'Cosmos',
    author: 'Carl Sagan',
    category: 'Science',
    price: 27,
    in_stock: true,
    published_year: 1980,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c0'),
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'Science',
    price: 32,
    in_stock: true,
    published_year: 2011,
    rating: 4.7
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46c1'),
    title: 'The Gene',
    author: 'Siddhartha Mukherjee',
    category: 'Science',
    price: 34,
    in_stock: true,
    published_year: 2016,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cb'),
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    category: 'Business',
    price: 36,
    in_stock: true,
    published_year: 2011,
    rating: 4.6
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cc'),
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Business',
    price: 27,
    in_stock: true,
    published_year: 2018,
    rating: 4.8
  },
  {
    _id: new ObjectId('6a491e9f6a5254d94b6f46cf'),
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    category: 'Fiction',
    price: 19,
    in_stock: true,
    published_year: 1937,
    rating: 4.8
  }
]
Connected successfully to the database server to read data
UPDATE price: matched 1, modified 1
UPDATE stock: matched 1, modified 1
UPDATE rating: matched 1, modified 1
DELETE 1: deleted 1
DELETE 2: deleted 1

 - Average price per category
┌─────────┬───────────────┬────────────────────┐
│ (index) │ _id           │ avgPrice           │
├─────────┼───────────────┼────────────────────┤
│ 0       │ 'Programming' │ 43.77777777777778  │
│ 1       │ 'Business'    │ 28.857142857142858 │
│ 2       │ 'Science'     │ 26.285714285714285 │
│ 3       │ 'History'     │ 26.2               │
│ 4       │ 'Fiction'     │ 20                 │
└─────────┴───────────────┴────────────────────┘

 - Number of books per category
┌─────────┬───────────────┬────────────┐
│ (index) │ _id           │ totalBooks │
├─────────┼───────────────┼────────────┤
│ 0       │ 'Programming' │ 9          │
│ 1       │ 'Science'     │ 7          │
│ 2       │ 'Business'    │ 7          │
│ 3       │ 'Fiction'     │ 6          │
│ 4       │ 'History'     │ 5          │
└─────────┴───────────────┴────────────┘

 - Average rating per category
┌─────────┬───────────────┬───────────────────┐
│ (index) │ _id           │ avgRating         │
├─────────┼───────────────┼───────────────────┤
│ 0       │ 'Programming' │ 4.588888888888889 │
│ 1       │ 'Science'     │ 4.571428571428571 │
│ 2       │ 'Business'    │ 4.5               │
│ 3       │ 'Fiction'     │ 4.416666666666667 │
│ 4       │ 'History'     │ 4.34              │
└─────────┴───────────────┴───────────────────┘

 - Top 5 most expensive books
┌─────────┬─────────────────────────────────────────┬────────────────────┬───────┐
│ (index) │ title                                   │ author             │ price │
├─────────┼─────────────────────────────────────────┼────────────────────┼───────┤
│ 0       │ 'Designing Data-Intensive Applications' │ 'Martin Kleppmann' │ 55    │
│ 1       │ 'Domain-Driven Design'                  │ 'Eric Evans'       │ 52    │
│ 2       │ 'Rust in Action'                        │ 'Tim McNamara'     │ 49    │
│ 3       │ 'Refactoring'                           │ 'Martin Fowler'    │ 47    │
│ 4       │ 'Modern Python'                         │ 'Andrew Hunt'      │ 44    │
└─────────┴─────────────────────────────────────────┴────────────────────┴───────┘

 - Explain plan before creating index

  - Stage:  COLLSCAN

  - Documents returned:  4

  - Documents examined:  34

  - Keys examined:  0

  - Execution time:  0

Index created: category_1_published_year_1

 - Explain plan before creating index
Stage:  FETCH
Documents returned:  4
Documents examined:  4
Keys examined:  4
Execution time (ms):  0

Process finished with exit code 0

```