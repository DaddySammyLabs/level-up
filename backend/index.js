import express from "express";

const app = express();

// run dev message
app.get("/", (req, res) => {
  res.send("All rights!");

  console.log("\x1b[1;37;42m Server OK 200 \x1b[0m"); // BLACK TEXT ON GREEN BACKGROUND
});

app.get("/items", (req, res) => {
  console.log("\x1b[1;37;42m /items-catalog 200 \x1b[0m"); // BLACK TEXT ON GREEN BACKGROUND
});

// http://localhost:4444/
app.listen(4444, (err) => {
  if (err) {
    return console.log(err);
  }
  //   console.log(" Server run");
  console.log("\x1b[30m Server run \x1b[0m"); // 31m-red, 30m-gray, 32m-green;
  //   console.log("\x1b[32m Server run \x1b[0m");
  //   console.log("\x1b[1;32m Server run \x1b[0m");
  //   console.log("\x1b[1;37;42m Server run  \x1b[0m"); // BLACK TEXT ON GREEN BACKGROUND
  //   console.log("\x1b[2;37;42m Server run  \x1b[0m"); // WHITE TEXT ON GREEN BACKGROUND
  //   console.log("\x1b[31m Server run \x1b[0m");
});
