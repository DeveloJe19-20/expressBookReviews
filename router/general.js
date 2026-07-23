const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

//A utility function for Task 6; checks if a user with the given username already exists
const doesExist = (username) => {
    // Filter the users array for any user with the same username
    let userswithsamename = users.filter((user) => {
        return user.username === username;
    });
    // Return true if any user with the same username is found, otherwise false
    if (userswithsamename.length > 0) {
        return true;
    } else {
        return false;
    }
}


public_users.post("/register", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;
  
    //If both username and password are provided
    if (username && password) {
          //Check if the user does not already exist
          if (!doesExist(username)){
            //Add the new user to the users array
            users.push({"username": username, "password": password});
            return res.status(200).json({message: "User successfully registered"});
          }
          //If the user already exists
          else {
          return res.status(404).json({message: "User already exists!"});
          }
    }
    
    //If username or password is missing, or both are missing, return an error
    return res.status(404).json({message: "Unable to register user."});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
    res.status(200).send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
    const isbn_num = req.params.isbn; //ISBN number obtained from the request parameters
    res.status(200).send(JSON.stringify(books[isbn_num]));
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  let book_keys = Object.keys(books);
  for (i = 0; i < book_keys.length; i++){
      let current_book_key = book_keys[i]
      let current_author = books[current_book_key].author;
      let current_book = books[current_book_key];
      if (req.params.author == current_author){
        return res.status(200).send(JSON.stringify(current_book));
      }
  }
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    let book_keys = Object.keys(books);
    for (i = 0; i < book_keys.length; i++){
        let current_book_key = book_keys[i]
        let current_title = books[current_book_key].title;
        let current_book = books[current_book_key];
        if (req.params.title == current_title){
          return res.status(200).send(JSON.stringify(current_book));
        }
    }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    let isbn_num = req.params.isbn;
    let book = books[isbn_num];
    res.status(200).send(JSON.stringify(book.reviews));
});

module.exports.general = public_users;
