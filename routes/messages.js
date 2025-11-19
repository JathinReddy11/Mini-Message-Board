const express = require("express");
const messageRouter = express.Router();
const { messages } = require("./index");

messageRouter.get("/:index", (req, res) =>
  res.render("messages", { messages: messages, index: req.params.index })
);

module.exports = messageRouter;
