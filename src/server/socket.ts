import { Server } from 'socket.io';

let io: Server | undefined;

export function getIO() {
  if (!io) {
    io = new Server({ path: '/api/socket' });
    io.on('connection', (socket) => {
      socket.on('board:join', (boardId: string) => socket.join(boardId));
      socket.on('cell:update', ({ boardId, payload }) => {
        socket.to(boardId).emit('cell:updated', payload);
      });
      socket.on('comment:add', ({ boardId, payload }) => {
        socket.to(boardId).emit('comment:added', payload);
      });
    });
  }

  return io;
}
