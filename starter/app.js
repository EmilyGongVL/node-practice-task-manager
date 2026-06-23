require("dotenv").config();
const express = require("express");
const connectDB = require("./db/connect");
const tasks = require("./routes/tasks");
const app = express();
const port = 3000;
app.use(express.json());

app.use("/api/v1/tasks", tasks);

app.get("/hello", (req, res) => {
  res.send("Hello World!");
});

const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(port, () => {
      console.log(`Example app listening at http://localhost:${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
