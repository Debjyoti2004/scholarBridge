import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

socket.on("connect", () => {
  console.log("Connected:", socket.id);

  const roomId = "69ddb93804bbf897f57242ae_69ddb515b46fe92a419d62ab";

  // Join room
  socket.emit("join_room", roomId);

  // Send message
  socket.emit("send_message", {
    room: roomId,
    message: "Hello from test client",
    senderId: "69ddb515b46fe92a419d62ab",
  });
  console.log("Sending message...");
});

socket.on("receive_message", (data) => {
  console.log("Received:", data);
});