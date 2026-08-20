# Quick Chat 💬

A real-time chat application built with **Node.js**, **Express**, **Socket.io**, and **MongoDB**. Users can register, log in, create dynamic chat rooms, and invite others via email.

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Node.js | Server-side runtime |
| Express.js | Backend framework |
| Socket.io | Real-time WebSocket communication |
| MongoDB | Database for user storage |
| EJS | Server-side templating |
| bcryptjs | Password hashing |
| Nodemailer | Email invitations |

## Project Structure

```
quick_Chat/
├── app.js                          # Entry point
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js       # Register & login logic
│   │   ├── chatController.js       # Chat page handlers
│   │   └── roomController.js       # Room creation & invite logic
│   ├── routes/
│   │   ├── authRoutes.js           # /login, /register
│   │   ├── chatRoutes.js           # /chat, /join
│   │   └── roomRoutes.js           # /, /search, /search-user
│   ├── services/
│   │   └── emailService.js         # Nodemailer invite service
│   ├── sockets/
│   │   └── chatSocket.js           # Socket.io event handlers
│   └── utils/
│       └── roomIdGenerator.js      # Unique room ID generator
├── frontend/
│   ├── views/
│   │   ├── index.ejs               # Landing page
│   │   ├── chatroom.ejs            # Chat room UI
│   │   ├── joinroom.ejs            # Join room form
│   │   └── search.ejs              # Create room & invite
│   └── public/
│       ├── images/                 # Static image assets
│       └── pages/
│           └── FAQPage.html        # FAQ page
├── package.json
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or above)
- [MongoDB](https://www.mongodb.com/) (running locally or a cloud URI)
- A Gmail account (for sending email invites)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rocko131205/quick_Chat.git
cd quick_Chat
```

### 2. Install dependencies

Navigate into the cloned repository and run the install command:

```bash
# Ensure you are in the quick_Chat directory
cd quick_Chat
npm install
```

### 3. Set up environment variables

Create a `.env` file in the **root directory** of the project (`quick_Chat/.env`):

```env
PORT=3570
MONGODB_URI=mongodb://localhost:27017
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

> **Note:** For `EMAIL_PASS`, use a [Gmail App Password](https://support.google.com/accounts/answer/185833), not your regular password.

### 4. Start MongoDB

Make sure MongoDB is running locally. You can open a new terminal window for this:

```bash
mongod
```

Or use a cloud MongoDB URI in your `.env` file.

### 5. Run the application

In the **root directory** (`quick_Chat`), start the server:

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

### 6. Open in browser

Visit [http://localhost:3570](http://localhost:3570)

## Features

- **User Authentication** — Register and login with email/password (bcrypt hashed)
- **Real-time Messaging** — Send and receive messages instantly via Socket.io
- **Dynamic Room Creation** — Auto-generated unique room IDs
- **Email Invites** — Invite others to join a room by sending them a link via email
- **Join/Leave Notifications** — System messages when users enter or leave a room
- **Timestamped Messages** — Every message displays its send time

## License

ISC
