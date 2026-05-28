const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: { origin: "http://localhost:3000" }
});

// 关键代码：把io挂载到全局
app.set('io', io);

io.on('connection', (socket) => {
  console.log('用户已连接:', socket.id);
});

// 挂载路由
const postsRouter = require('./routes/posts');
app.use('/api/posts', postsRouter);

server.listen(5000, () => {
  console.log("后端服务已启动：5000 端口");
});