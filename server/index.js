const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User is connected ${socket.id}`);
  socket.on("Typing", () => {
    io.emit("WhoisTyping", `${socket.id} is Typing`);
  });

  socket.on("StoppedTyping", () => {
    io.emit("StoppedTyping");
  });
  socket.on("send_message", (data) => {
    console.log(`Received message: ${data.message}`);
    io.emit("recieve_message", data);
  });

  socket.on("disconnect", () => {
    console.log(`❌ User Disconnected: ${socket.id}`);
  });
});

const PORT = 8080;
server.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
