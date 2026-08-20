import nodemailer from "nodemailer";
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3570;

const sendRoomLink = async (userEmail, roomId) => {
    const roomLink = `http://localhost:${PORT}/chat/${roomId}`;
    const roomIdMessage = `Room ID: ${roomId}`;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: userEmail,
        subject: 'Join Your Chat Room',
        text: `Click the following link to join the chat room: ${roomLink}\n\n${roomIdMessage}`
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully");
    } catch (error) {
        console.error("Error sending email:", error);
        throw new Error("Failed to send email: " + error.message);
    }
};

export default sendRoomLink;
