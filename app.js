const { indexRouter } = require("./routes/index");
const newRouter = require("./routes/new");
const messageRouter = require("./routes/messages");
const path = require("path");
const express = require("express");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);
app.use("/new", newRouter);
app.use("/messages", messageRouter);
app.listen(3000, () => console.log("Server running at port 3000"));
