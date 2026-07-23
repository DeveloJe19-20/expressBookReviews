const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}

const authenticatedUser = (username,password)=>{ //returns boolean
    //write code to check if username and password match the one we have in records.
    // Filter the users array for any user with the same username and password
    let validusers = users.filter((user) => {
        return (user.username === username && user.password === password);
    });
    // Return true if any valid user is found, otherwise false
    if (validusers.length > 0) {
        return true;
    } else {
        return false;
    }
}


//only registered users can login
regd_users.post("/login", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;
  // Check if username or password is missing
  if (!username || !password) {
    return res.status(404).json({ message: "Error logging in" });
  }
  // Authenticate user with JWT
  if (authenticatedUser(username, password)) {
      // Generate JWT access token
      let accessToken = jwt.sign({
          data: password
      }, 'access', { expiresIn: 60 * 60 });
      // Store access token and username in session
      req.session.authorization = {
            accessToken, username
      }
      return res.status(200).send("User successfully logged in");
    } 
    else {
        return res.status(208).json({ message: "Invalid Login. Check username and password" });
    }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    let user_book_review = req.query.review; //The review provided in the URL
    let isbn_num = req.params.isbn;   //The ISBN provided in the URL
    let current_user = req.session.authorization["username"]; //The username of current user
    let book = books[isbn_num];   //The book object obtained with ISBN
    //Updating the reviews object in the books object with the user's review
    //where the key-value pair is username:review
    book.reviews[current_user] = user_book_review;
    res.status(201).send("User added a review: " + JSON.stringify(book));
});

//Delete a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
   
    let isbn_num = req.params.isbn;
    let current_user = req.session.authorization["username"];
    let book = books[isbn_num];
    //Statement that deletes a property from the reviews object with the current user's username as the key
    //ensuring only the user's review is deleted
    delete book.reviews[current_user];
    res.send('User deleted a review: ' + JSON.stringify(book));

});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
