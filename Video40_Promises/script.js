//! Promise:
//? The Promise Object represents the eventual completion of and asynchronous operation and its resulting value.
//? It has three stages
//1 Pending
//2 Fulfilled
//3 Rejected

// fetch("https://api.github.com/users").then().catch().finally();

//! Promise 1
//! Previously we were using Q bluebird these were libraries
const promiseOne = new Promise(function (res, rej) {
  //Do an async tasks
  //DB calls, CryptoGraphy, network
  setTimeout(() => {
    console.log("Async task has been completed!!");
    res();
  }, 1000);
});

promiseOne.then(function () {
  console.log("Promise comsumed!!");
});

new Promise(function (res, rej) {
  setTimeout(() => {
    console.log("Async task 2");
    res();
  }, 1000);
}).then(() => {
  console.log("Async task 2 resolved");
});

const promiseThree = new Promise(function (res, rej) {
  setTimeout(() => {
    res({ username: "Shanu", email: "shanu.google.io" });
  }, 1000);
});

promiseThree.then(function (data) {
  console.log(data);
});

const promiseFour = new Promise(function (res, rej) {
  setTimeout(() => {
    let error = false;
    if (!error) {
      res({ username: "Pasmina", password: 123 });
    } else {
      rej("Error: Something went wrong!!");
    }
  }, 1000);
});

promiseFour
  .then((user) => {
    console.log(user);
    return user.username;
  })
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("The promise is either resolved or rejected");
  });

const promiseFive = new Promise((res, rej) => {
  setTimeout(() => {
    let error = true;
    if (!error) {
      res({ username: "JavaScript", password: 123 });
    } else {
      rej("Error: JS went wrong");
    }
  }, 1000);
});

async function consumePromiseFive() {
  try {
    const res = await promiseFive;
    console.log(res);
  } catch (error) {
    console.log(error);
  }
}

consumePromiseFive();

// async function fetchData() {
//   try {
//     const res = await fetch("https://api.github.com/users");
//     const data = await res.json();
//     console.log(data);
//   } catch (error) {
//     console.log("E: ", error);
//   }
// }
// fetchData();

fetch("https://api.github.com/users/Stack-Sculptor-Shanu")
  .then((data) => {
    console.log(data);
    return data.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });
