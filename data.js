// ─── Constants ───────────────────────────────────────────────────────────────

export const GENRES = [
  "All","Classic","Dystopian","Sci-Fi","Fiction",
  "Non-Fiction","Self-Help","Fantasy","Mystery","Romance",
  "History","Biography","Science","Technology",
];

export const FINE_PER_DAY = 5; // ₹ per day
export const LOAN_DAYS    = 14;

// ─── Seed Data ────────────────────────────────────────────────────────────────

export const INITIAL_BOOKS = [
  { id:1, title:"The Great Gatsby",         author:"F. Scott Fitzgerald", isbn:"978-0743273565", genre:"Classic",     year:1925, copies:3, available:2, cover:"📗" },
  { id:2, title:"To Kill a Mockingbird",    author:"Harper Lee",          isbn:"978-0061935466", genre:"Classic",     year:1960, copies:4, available:3, cover:"📘" },
  { id:3, title:"1984",                     author:"George Orwell",       isbn:"978-0451524935", genre:"Dystopian",   year:1949, copies:5, available:4, cover:"📙" },
  { id:4, title:"Dune",                     author:"Frank Herbert",       isbn:"978-0441013593", genre:"Sci-Fi",      year:1965, copies:3, available:1, cover:"📕" },
  { id:5, title:"The Alchemist",            author:"Paulo Coelho",        isbn:"978-0062315007", genre:"Fiction",     year:1988, copies:6, available:5, cover:"📗" },
  { id:6, title:"Sapiens",                  author:"Yuval Noah Harari",   isbn:"978-0062316097", genre:"Non-Fiction", year:2011, copies:4, available:4, cover:"📘" },
  { id:7, title:"Atomic Habits",            author:"James Clear",         isbn:"978-0735211292", genre:"Self-Help",   year:2018, copies:5, available:3, cover:"📙" },
  { id:8, title:"The Hobbit",               author:"J.R.R. Tolkien",      isbn:"978-0547928227", genre:"Fantasy",     year:1937, copies:4, available:2, cover:"📕" },
  { id:9, title:"Clean Code",               author:"Robert C. Martin",    isbn:"978-0132350884", genre:"Technology",  year:2008, copies:3, available:3, cover:"📗" },
  { id:10,title:"The Da Vinci Code",        author:"Dan Brown",           isbn:"978-0307474278", genre:"Mystery",     year:2003, copies:5, available:4, cover:"📘" },
];

export const INITIAL_MEMBERS = [
  { id:1, name:"Arjun Sharma",  email:"arjun@email.com",  phone:"9876543210", joined:"2024-01-15", status:"Active"   },
  { id:2, name:"Priya Patel",   email:"priya@email.com",  phone:"9876543211", joined:"2024-02-20", status:"Active"   },
  { id:3, name:"Rahul Verma",   email:"rahul@email.com",  phone:"9876543212", joined:"2024-03-10", status:"Active"   },
  { id:4, name:"Sneha Gupta",   email:"sneha@email.com",  phone:"9876543213", joined:"2024-04-05", status:"Inactive" },
  { id:5, name:"Vikram Singh",  email:"vikram@email.com", phone:"9876543214", joined:"2024-05-12", status:"Active"   },
  { id:6, name:"Neha Joshi",    email:"neha@email.com",   phone:"9876543215", joined:"2024-06-18", status:"Active"   },
];

export const INITIAL_ISSUES = [
  { id:1, bookId:1,  memberId:1, issueDate:"2025-04-01", dueDate:"2025-04-15", returnDate:"2025-04-14", status:"Returned", fine:0   },
  { id:2, bookId:4,  memberId:2, issueDate:"2025-05-01", dueDate:"2025-05-15", returnDate:null,         status:"Issued",   fine:0   },
  { id:3, bookId:8,  memberId:3, issueDate:"2025-04-20", dueDate:"2025-05-04", returnDate:null,         status:"Overdue",  fine:110 },
  { id:4, bookId:7,  memberId:5, issueDate:"2025-04-25", dueDate:"2025-05-09", returnDate:"2025-05-09", status:"Returned", fine:0   },
  { id:5, bookId:3,  memberId:1, issueDate:"2025-05-05", dueDate:"2025-05-19", returnDate:null,         status:"Issued",   fine:0   },
  { id:6, bookId:10, memberId:6, issueDate:"2025-05-10", dueDate:"2025-05-24", returnDate:null,         status:"Issued",   fine:0   },
];
