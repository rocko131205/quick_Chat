// Render the chat page
const getChatPage = (req, res) => {
    const { roomId } = req.params;
    const { username } = req.query;

    if (!username) {
        return res.redirect(`/join-room/${roomId}`);
    }

    res.render('chatroom', { roomTitle: "Chat Room", roomId, username });
};

// Handle chat form submission (redirect to chat room)
const joinChat = (req, res) => {
    const { roomId, username } = req.body;

    if (!roomId || !username) {
        return res.status(400).send('Room ID and username are required to join a chat.');
    }

    res.redirect(`/chat/${roomId}?username=${username}`);
};

// Render the join room page
const getJoinPage = (req, res) => {
    res.render('joinRoom');
};

// Render the join room page with a specific room ID
const getJoinPageWithRoom = (req, res) => {
    const { roomId } = req.params;
    res.render('joinRoom', { roomId });
};

// Handle join room form submission
const joinRoom = (req, res) => {
    const { roomId, username } = req.body;
    res.redirect(`/chat/${roomId}?username=${username}`);
};

export { getChatPage, joinChat, getJoinPage, getJoinPageWithRoom, joinRoom };
