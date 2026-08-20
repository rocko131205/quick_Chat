import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { fileURLToPath } from 'url';
import path from "path";
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

// Backend imports
import { connectDB } from './backend/config/db.js';
import setupSocket from './backend/sockets/chatSocket.js';
import authRoutes from './backend/routes/authRoutes.js';
import chatRoutes from './backend/routes/chatRoutes.js';
import roomRoutes from './backend/routes/roomRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3570;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'frontend', 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'frontend', 'public')));
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/', roomRoutes);
app.use('/', authRoutes);
app.use('/', chatRoutes);

// Socket.io setup
setupSocket(io);

// Connect to database and start server
connectDB().then(() => {
    server.listen(PORT, () => {
        console.log(`Server is running on ${PORT}`);
    });
});
