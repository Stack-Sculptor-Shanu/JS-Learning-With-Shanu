//! API request (XHR) --> XML HTTP Request
const xhr = new XMLHttpRequest();
xhr.open("GET", "https://api.github.com/users");
xhr.onreadystatechange = function () {
  console.log(xhr.readyState);
  if (xhr.readyState == 4) {
    const data = JSON.parse(this.responseText);
    console.log(data);
  }
};
xhr.send();
