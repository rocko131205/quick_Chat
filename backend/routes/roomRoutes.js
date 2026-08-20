import express from 'express';
import { getHomePage, getSearchPage, searchUser, createRoomAndInvite } from '../controllers/roomController.js';

const router = express.Router();

router.get('/', getHomePage);
router.get('/search', getSearchPage);
router.post('/search', searchUser);
router.post('/search-user', createRoomAndInvite);

export default router;
