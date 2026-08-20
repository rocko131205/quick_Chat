const generateRoomId = () => {
    return `room-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
};

export default generateRoomId;
