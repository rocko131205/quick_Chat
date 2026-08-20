const setupSocket = (io) => {
    io.on('connection', (socket) => {
        console.log('User Connected:', socket.id);

        socket.on('joinRoom', ({ roomId, username }) => {
            console.log(`Received roomId: ${roomId}, username: ${username}`);

            if (!username) {
                console.error(`Username is undefined for socket ID: ${socket.id}`);
                return;
            }

            socket.join(roomId);
            const timestamp = new Date().toISOString();
            io.to(roomId).emit('message', { isSystem: true, message: `${username} has joined the room.`, timestamp });
        });

        socket.on('chatMessage', ({ roomId, username, message }) => {
            console.log(`Message received in room ${roomId} from ${username}: ${message}`);
            const timestamp = new Date().toISOString();
            io.to(roomId).emit('message', { username, message, timestamp });
        });

        socket.on('leaveRoom', ({ roomId, username }) => {
            if (!username) {
                console.error(`Username is undefined for socket ID: ${socket.id}`);
                return;
            }

            socket.leave(roomId);
            const timestamp = new Date().toISOString();
            io.to(roomId).emit('message', { isSystem: true, message: `${username} has left the room.`, timestamp });
            console.log(`User ${username} (${socket.id}) left room: ${roomId}`);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};

export default setupSocket;
