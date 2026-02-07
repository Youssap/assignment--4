/* 1 */
const express = require("express");
const app = express();

let users = [];

app.post("/user", (req, res) => {
  let data = "";

  req.on("data", chunk => {
    data += chunk;
  });

  req.on("end", () => {
    const userData = JSON.parse(data);

    const isEmailUsed = users.some(u => u.email === userData.email);
    if (isEmailUsed) {
      return res.send({ message: "email already exists." });
    }

    users.push(userData);

    res.send({
      message: "user added successfully.",
      success: true,
      data: userData
    });
  });
});

const port = 3000;
app.listen(port, () => {
  console.log("Server running on port", port);
});


/*2*/
const express2 = require("express");
const fs = require("fs");
const app2 = express2();

app2.patch("/user/:id", (req, res) => {
  const id = req.params.id;
  let body = "";

  req.on("data", chunk => {
    body += chunk;
  });

  req.on("end", () => {
    body = JSON.parse(body);

    fs.readFile("users.json", "utf8", (err, data) => {
      let users = [];
      if (!err && data) {
        users = JSON.parse(data);
      }

      const user = users.find(u => u.id == id);
      if (!user) {
        return res.send({ message: "user id not found." });
      }

      for (let key in body) {
        user[key] = body[key];
      }

      fs.writeFile("users.json", JSON.stringify(users, null, 2), () => {
        res.send({
          message: `user ${Object.keys(body)[0]} updated successufly`
        });
      });
    });
  });
});

app2.listen(port, () => {
  console.log("Application is running on port", port);
});


/* 3 */
const express3 = require("express");
const fs3 = require("fs");
const app3 = express3();

app3.delete("/user/:id", (req, res) => {
  const userId = req.params.id;

  fs3.readFile("users.json", "utf8", (err, fileData) => {
    let users = [];

    if (!err && fileData) {
      users = JSON.parse(fileData);
    }

    const index = users.findIndex(user => user.id == userId);
    if (index === -1) {
      return res.send({ message: "user id not found." });
    }

    users.splice(index, 1);

    fs3.writeFile("users.json", JSON.stringify(users, null, 2), () => {
      res.send({ message: "user deleted successfully." });
    });
  });
});

app3.listen(port, () => {
  console.log("Server running on port", port);
});


/* 4 */
const express4 = require("express");
const fs4 = require("fs");
const app4 = express4();

app4.get("/user/getByName", (req, res) => {
  const name = req.query.name;

  fs4.readFile("users.json", "utf8", (err, data) => {
    let users = [];

    if (!err && data) {
      users = JSON.parse(data);
    }

    const user = users.find(user => user.name === name);

    if (!user) {
      return res.send({
        message: "user Name not found."
      });
    }

    res.send(user);
  });
});

app4.listen(port, () => {
  console.log("Application is running on port", port);
});


/* 5 */
const express5 = require("express");
const fs5 = require("fs");
const app5 = express5();

app5.get("/user", (req, res) => {
  fs5.readFile("users.json", "utf8", (err, fileData) => {
    let users = [];

    if (!err && fileData) {
      users = JSON.parse(fileData);
    }

    res.send(users);
  });
});

app5.listen(port, () => {
  console.log("Server running on port", port);
});


/* 6 */
const express6 = require("express");
const fs6 = require("fs");
const app6 = express6();

app6.get("/user/filter", (req, res) => {
  const minAge = parseInt(req.query.minAge);

  fs6.readFile("users.json", "utf8", (err, data) => {
    let users = [];
    if (!err && data) {
      users = JSON.parse(data);
    }

    const filteredUsers = users.filter(user => parseInt(user.age) >= minAge);

    if (filteredUsers.length === 0) {
      return res.send({ message: "no user found." });
    }

    res.send(filteredUsers);
  });
});

app6.listen(port, () => {
  console.log("Application is running on port", port);
});


/* 7*/
const express7 = require("express");
const fs7 = require("fs");
const app7 = express7();

app7.get("/user/:id", (req, res) => {
  const userId = req.params.id;

  fs7.readFile("users.json", "utf8", (err, fileData) => {
    let users = [];

    if (!err && fileData) {
      users = JSON.parse(fileData);
    }

    const user = users.find(user => user.id == userId);

    if (!user) {
      return res.send({ message: "user not found." });
    }

    res.send(user);
  });
});

app7.listen(port, () => {
  console.log("Server running on port", port);
});
