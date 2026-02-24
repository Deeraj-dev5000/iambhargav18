const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.static("."));

app.post("/save", (req, res) => {

  let existingData = [];

  if (fs.existsSync("data.json")) {
    existingData = JSON.parse(fs.readFileSync("data.json"));
  }

  existingData.push(req.body);

  fs.writeFileSync("data.json", JSON.stringify(existingData, null, 2));

  res.json({ message: "Data saved successfully" });

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});