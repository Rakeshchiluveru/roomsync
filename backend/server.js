const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");
const http = require("http");

const { Server } = require("socket.io");

const Expense = require("./models/Expense");
const User = require("./models/User");
const Room = require("./models/Room");
const Notification = require("./models/Notification");
const Bill = require("./models/Bill");
const Profile = require("./models/Profile");
const Message = require("./models/Message");

const app = express();

const server = http.createServer(app);

// ==========================
// SOCKET IO
// ==========================

const io = new Server(server, {

  cors: {

    origin: "http://localhost:5173",

    methods: ["GET", "POST"]

  }

});

io.on("connection", (socket) => {

  console.log("User Connected");

  // JOIN ROOM

  socket.on("join_room", (roomId) => {

    socket.join(roomId);

  });

  // SEND MESSAGE

  socket.on("send_message", async (data) => {

    const message = new Message({

      roomId: data.roomId,

      sender: data.sender,

      message: data.message

    });

    await message.save();

    io.to(data.roomId).emit(

      "receive_message",

      data

    );

  });

  socket.on("disconnect", () => {

    console.log("User Disconnected");

  });

});

// ==========================
// MIDDLEWARE
// ==========================

app.use(cors());

app.use(express.json());

app.use(

  "/uploads",

  express.static(

    path.join(__dirname, "uploads")

  )

);

// ==========================
// MULTER STORAGE
// ==========================

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(null, "uploads");

  },

  filename: function (req, file, cb) {

    cb(

      null,

      Date.now() +

      path.extname(file.originalname)

    );

  }

});

const upload = multer({

  storage: storage

});

// ==========================
// ROOM ID GENERATOR
// ==========================

function generateRoomId() {

  const chars =

  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  let roomId = "";

  for (let i = 0; i < 6; i++) {

    roomId += chars.charAt(

      Math.floor(

        Math.random() * chars.length

      )

    );

  }

  return roomId;

}

// ==========================
// DATABASE
// ==========================

mongoose.connect(

  "mongodb://127.0.0.1:27017/roommanagement"

)

.then(() => {

  console.log("MongoDB Connected");

})

.catch((err) => {

  console.log(err);

});

// ==========================
// AUTO RENT REMINDER
// ==========================

setInterval(async () => {

  const today = new Date().getDate();

  if (today >= 8 && today <= 10) {

    const rooms = await Room.find();

    for (const room of rooms) {

      const existingReminder =

      await Notification.findOne({

        roomId: room.roomId,

        message: "Monthly rent reminder"

      });

      if (!existingReminder) {

        const notification =

        new Notification({

          roomId: room.roomId,

          message: "Monthly rent reminder"

        });

        await notification.save();

      }

    }

  }

}, 10000);

// ==========================
// SIGNUP API
// ==========================

app.post("/signup", async (req, res) => {

  try {

    const {

      name,
      email,
      password,
      role,
      roomName,
      roomId

    } = req.body;

    const existingUser =

    await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({

        message: "User already exists"

      });

    }

    const hashedPassword =

    await bcrypt.hash(password, 10);

    // ADMIN

    if (role === "admin") {

      const uniqueRoomId = generateRoomId();

      const admin = new User({

        name,
        email,

        password: hashedPassword,

        role,

        roomId: uniqueRoomId,

        approved: true

      });

      await admin.save();

      const room = new Room({

        roomName,

        roomId: uniqueRoomId,

        adminId: admin._id,

        rent: 0

      });

      await room.save();

      return res.status(201).json({

        message: "Room Created Successfully",

        roomId: uniqueRoomId

      });

    }

    // MEMBER

    else {

      const room = await Room.findOne({

        roomId

      });

      if (!room) {

        return res.status(400).json({

          message: "Invalid Room ID"

        });

      }

      const member = new User({

        name,
        email,

        password: hashedPassword,

        role,

        roomId,

        approved: false

      });

      await member.save();

      return res.status(201).json({

        message: "Request Sent To Admin"

      });

    }

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// LOGIN API
// ==========================

app.post("/login", async (req, res) => {

  try {

    const {

      email,
      password

    } = req.body;

    const user =

    await User.findOne({ email });

    if (!user) {

      return res.status(400).json({

        message: "User not found"

      });

    }

    if (!user.approved) {

      return res.status(400).json({

        message: "Waiting For Admin Approval"

      });

    }

    const isMatch =

    await bcrypt.compare(

      password,

      user.password

    );

    if (!isMatch) {

      return res.status(400).json({

        message: "Invalid Password"

      });

    }

    res.json({

      message: "Login Successful",

      user

    });

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// ROOM DETAILS
// ==========================

app.get("/room/:roomId", async (req, res) => {

  try {

    const room =

    await Room.findOne({

      roomId: req.params.roomId

    });

    res.json(room);

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// UPDATE RENT
// ==========================

app.put("/update-rent/:roomId", async (req, res) => {

  try {

    const { rent } = req.body;

    await Room.findOneAndUpdate(

      {

        roomId: req.params.roomId

      },

      {

        rent

      }

    );

    res.json({

      message: "Rent Updated"

    });

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// APPROVALS
// ==========================

app.get(

  "/pending-members/:roomId",

  async (req, res) => {

    try {

      const members =

      await User.find({

        roomId: req.params.roomId,

        approved: false,

        role: "member"

      });

      res.json(members);

    }

    catch (error) {

      res.status(500).json(error);

    }

  }

);

app.put("/approve-member/:id", async (req, res) => {

  try {

    await User.findByIdAndUpdate(

      req.params.id,

      {

        approved: true

      }

    );

    res.json({

      message: "Member Approved"

    });

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// EXPENSES
// ==========================

app.post("/add-expense", async (req, res) => {

  try {

    const expense = new Expense(req.body);

    await expense.save();

    res.status(201).json({

      message: "Expense Added Successfully"

    });

  }

  catch (error) {

    res.status(500).json(error);

  }

});

app.get("/expenses", async (req, res) => {

  try {

    const expenses = await Expense.find();

    res.json(expenses);

  }

  catch (error) {

    res.status(500).json(error);

  }

});

app.delete("/delete-expense/:id", async (req, res) => {

  try {

    await Expense.findByIdAndDelete(

      req.params.id

    );

    res.json({

      message: "Expense Deleted"

    });

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// NOTIFICATIONS
// ==========================

app.get(

  "/notifications/:roomId",

  async (req, res) => {

    try {

      const notifications =

      await Notification.find({

        roomId: req.params.roomId

      }).sort({

        createdAt: -1

      });

      res.json(notifications);

    }

    catch (error) {

      res.status(500).json(error);

    }

  }

);

app.post("/add-notification", async (req, res) => {

  try {

    const notification =

    new Notification(req.body);

    await notification.save();

    res.json({

      message: "Notification Added"

    });

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// BILL UPLOAD
// ==========================

app.post(

  "/upload-bill",

  upload.single("bill"),

  async (req, res) => {

    try {

      const {

        roomId,
        uploadedBy

      } = req.body;

      const bill = new Bill({

        roomId,

        uploadedBy,

        fileName: req.file.filename,

        filePath: req.file.path

      });

      await bill.save();

      res.json({

        message: "Bill Uploaded"

      });

    }

    catch (error) {

      res.status(500).json(error);

    }

  }

);

app.get("/bills/:roomId", async (req, res) => {

  try {

    const bills =

    await Bill.find({

      roomId: req.params.roomId

    }).sort({

      createdAt: -1

    });

    res.json(bills);

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// PROFILE IMAGE
// ==========================

app.post(

  "/upload-profile",

  upload.single("image"),

  async (req, res) => {

    try {

      const { userId } = req.body;

      const existingProfile =

      await Profile.findOne({

        userId

      });

      if (existingProfile) {

        existingProfile.image =

        req.file.path;

        await existingProfile.save();

      }

      else {

        const profile = new Profile({

          userId,

          image: req.file.path

        });

        await profile.save();

      }

      res.json({

        message: "Profile Uploaded"

      });

    }

    catch (error) {

      res.status(500).json(error);

    }

  }

);

app.get("/profile/:userId", async (req, res) => {

  try {

    const profile =

    await Profile.findOne({

      userId: req.params.userId

    });

    res.json(profile);

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// CHAT MESSAGES
// ==========================

app.get("/messages/:roomId", async (req, res) => {

  try {

    const messages =

    await Message.find({

      roomId: req.params.roomId

    });

    res.json(messages);

  }

  catch (error) {

    res.status(500).json(error);

  }

});

// ==========================
// START SERVER
// ==========================

server.listen(5000, () => {

  console.log(

    "Server running on port 5000"

  );

});