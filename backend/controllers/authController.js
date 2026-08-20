import bcrypt from 'bcryptjs';
import { getDB } from '../config/db.js';

// Register a new user
const register = async (req, res) => {
    const { email, password, roomId } = req.body;
    const db = getDB();

    try {
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const existingUser = await db.collection('users').findOne({ email });
        if (existingUser) {
            return res.status(409).json({ error: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await db.collection('users').insertOne({
            email,
            password: hashedPassword,
        });

        if (result.insertedId) {
            if (roomId) {
                return res.redirect(`/join-room/${roomId}`);
            }
            return res.redirect('/search');
        } else {
            return res.status(400).json({ error: 'Failed to register user' });
        }
    } catch (error) {
        console.error('Error registering user:', error);
        return res.status(500).json({ error: 'Error registering user' });
    }
};

// Login an existing user
const login = async (req, res) => {
    const { email, password, roomId } = req.body;
    const db = getDB();

    try {
        const user = await db.collection('users').findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        if (roomId) {
            return res.redirect(`/join-room/${roomId}`);
        }
        return res.redirect('/search');
    } catch (error) {
        console.error('Error logging in user:', error);
        return res.status(500).json({ error: 'Error logging in user' });
    }
};

export { register, login };
