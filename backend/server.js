
require('./db.config')

const express = require('express');
const cors = require('cors');


const app = express();


app.use(cors());
app.use(express.json());
const cityRoute = require("./src/route/city.route")

app.use("/api", cityRoute)

app.get("/", (req, res) => {
  res.send("Hello from backend!!");
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT} port`);
});
