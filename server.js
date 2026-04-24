// server.js (Pusher Version)
const Pusher = require("pusher");
const express = require('express');
const cors = require('cors');
const app = express();

const pusher = new Pusher({
  appId: "2100429",
  key: "1bff807fff9ade33dd6e",
  secret: "38a9ef4ddadb9e409522",
  cluster: "ap2",
  useTLS: true
});

app.use(cors());
app.use(express.json());

app.post("/mission-control", (req, res) => {
  pusher.trigger("mission-channel", "start-event", req.body);
  res.json({ message: "Command sent!" });
});

const port = 8088;
app.listen(port, () => console.log(`Pusher auth server running on port ${port}`));