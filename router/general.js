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
    
    //If username or password is missing, or both are missing, return a message
    return res.status(404).json({message: "Unable to register user."});
});

//Task 10:
public_users.get('/',function (req, res) {
    let myPromise = new Promise((resolve,reject) => {
      setTimeout(() => {
        resolve(books);
      },3000)}
    )

    myPromise.then((bookData) => {
      console.log('Promise successful')
      res.send(JSON.stringify(bookData));
    })
});


//Task 11
public_users.get('/isbn/:isbn',function (req, res) {
    let myPromise = new Promise((resolve,reject) => {
      setTimeout(() => {
        resolve(books);
      },3000)}
    )

    myPromise.then((bookData) => {
      console.log('Promise successful');
      let isbn_num = req.params.isbn;
      res.send('Book details for ISBN ' + isbn_num + ' :' + JSON.stringify(bookData[isbn_num]));
    })
 });

//Task 12
public_users.get('/author/:author', function (req, res) {
    let myPromise = new Promise((resolve,reject) => {
      setTimeout(() => {
          let book_keys = Object.keys(books);
          let success = false; //Default
          let matchingBook;
          for (i = 0; i < book_keys.length; i++) {
              let current_book_key = book_keys[i]
              let current_author = books[current_book_key].author;
              if (req.params.author == current_author){
                success = true;
                matchingBook = books[current_book_key];
              }
          }
          //Outside the loop, resolve or reject the promise depending on value
          //of 'success' variable
          if (success) {
             resolve(matchingBook);
          }
          else{
            reject("Author was not found");
          }
        },3000)
    })

    myPromise.then((matchingBook) => {
        return res.send("Found a book with this author: " + JSON.stringify(matchingBook));

    })
    .catch(()=>{
        return res.status(404).json({message: "Author not found"});

    })
  
 });

//Task 13
public_users.get('/title/:title',function (req, res) {
  //Write your code here
  let myPromise = new Promise((resolve,reject) => {
      setTimeout(() => {
        let success = false;
        let book_keys = Object.keys(books);
        let matchingBook;
        for (i = 0; i < book_keys.length; i++){
          let current_book_key = book_keys[i]
          let current_title = books[current_book_key].title;
          let current_book = books[current_book_key];
          if (req.params.title == current_title){
              success = true;
              matchingBook = current_book;
            
          }
          
       }
       //Outside the loop, resolve or reject the promise depending on value
       //of 'success' variable
       if (success) {
             resolve(matchingBook);
          }
       else{
            reject("Author was not found");
          }

      },3000)}
    )
  myPromise.then((matchingBook) => {
      return res.send("Found a book with this title: " + JSON.stringify(matchingBook));
  })
  .catch(() => {
      return res.status(404).json({message: "Title not found"});
  })
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    let isbn_num = req.params.isbn;
    let book = books[isbn_num];
    res.status(200).send(JSON.stringify(book.reviews));
});

module.exports.general = public_users;
