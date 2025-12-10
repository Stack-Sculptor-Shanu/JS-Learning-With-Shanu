//! Object literals
const user = {
  username: "Shanu",
  loginCount: 7,
  signedIn: true,
  getUserDetails: function () {
    // console.log("Got user details from database!!");
    console.log(`Username: ${this.username}`);
  },
};

//! Now If I wanna create a new user like user 2 again I need to do the copy paste to avoid this we can use constructor function
// console.log(user.username);
// console.log(user.getUserDetails());

function User(username, loginCount, isLoggedIn) {
  this.username = username;
  this.loginCount = loginCount;
  this.isLoggedIn = isLoggedIn;
  this.greeting = function () {
    console.log(`welcome ${this.username}`);
  };

  return this;
}

//! new keyword creates an object which is known as instance
//! Constructor functions are getting called using new keyword
//! third step all these arguments are getting injected
//! we are getting the objects
const userOne = new User("Shanu", 7, true);
const userTwo = new User("Coffee aur code", 11, false);
console.log(userOne);
console.log(userTwo);
//! Read about instace of
