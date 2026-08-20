import express from 'express';
import { getChatPage, joinChat, getJoinPage, getJoinPageWithRoom, joinRoom } from '../controllers/chatController.js';

const router = express.Router();

router.get('/join', getJoinPage);
router.get('/join-room/:roomId', getJoinPageWithRoom);
router.post('/join-room', joinRoom);
router.post('/chat', joinChat);
router.get('/chat/:roomId', getChatPage);

export default router;
