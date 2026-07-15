import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';
import env from './config/env.js';

const dbAvailable = await connectDB();
app.set('dbAvailable', dbAvailable);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: env.clientUrl,
    credentials: true
  }
});

io.on('connection', (socket) => {
  socket.on('join-order-room', (orderId) => {
    socket.join(`order:${orderId}`);
  });
});

app.set('io', io);

server.listen(env.port, () => {
  console.log(`Velora API running on port ${env.port}`);
});
