import { getDB } from '../config/db.js';
import generateRoomId from '../utils/roomIdGenerator.js';
import sendRoomLink from '../services/emailService.js';

// Render the home page
const getHomePage = (req, res) => {
    res.render('index');
};

// Render the search/invite page
const getSearchPage = (req, res) => {
    res.render('search');
};

// Search for a user by email
const searchUser = async (req, res) => {
    const db = getDB();

    try {
        const userEmail = req.body.email;
        const user = await db.collection('users').findOne({ email: userEmail });
        if (user) {
            res.render('userDetails', { user });
        } else {
            res.status(404).send('User not found');
        }
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
};

// Create a room and send invite email
const createRoomAndInvite = async (req, res) => {
    const { email } = req.body;
    const roomId = generateRoomId();

    res.redirect(`/join-room/${roomId}`);

    try {
        await sendRoomLink(email, roomId);
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

export { getHomePage, getSearchPage, searchUser, createRoomAndInvite };
