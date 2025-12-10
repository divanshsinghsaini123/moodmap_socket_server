const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow all frontend origins
  }
});

// socket connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Receive message
  socket.on("VoteMessage", (data) => {
    console.log("Message received:", data);

    // Broadcast to everyone
    socket.broadcast.emit("VoteMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// run server
const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Socket.IO server running on port ${PORT}`);
});
