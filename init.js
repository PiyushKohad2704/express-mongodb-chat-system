// const mongoose = require('mongoose');
// const Chat = require('./models/chat.js'); 

// main().then(() => console.log('Connected to MongoDB'))
// .catch(err => console.log(err));

// async function main() {
//   await mongoose.connect('mongodb://localhost:27017/whatsapp')
// }   

// let allChats = [
//     {
//     from: "Alice",
//     to: "Bob",
//     msg: "Hello, Bob!",
//     createdAt: new Date()
//     },
//     {
//     from: "Bob",
//     to: "Alice",
//     msg: "Hi, Alice!",
//     createdAt: new Date()
//     },
//     {
//     from: "Kaira",
//     to: "Rahul",
//     msg: "Hey, Rahul!",
//     createdAt: new Date()
//     },
//     {
//     from: "Kalash",
//     to: "Maya",
//     msg: "Hi, Maya!",
//     createdAt: new Date()   
//     }
// ]
// Chat.insertMany(allChats).then(() => console.log('Chat messages inserted'))
// .catch(err => console.log(err));

const mongoose = require('mongoose');
const Chat = require('./models/chat.js'); 

const mongoUrl = process.env.MONGODB_URI || "mongodb://localhost:27017/whatsapp";

main()
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

async function main() {
  await mongoose.connect(mongoUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
}

// Sample data
let allChats = [
  {
    from: "Alice",
    to: "Bob",
    msg: "Hello, Bob!",
    createdAt: new Date()
  },
  {
    from: "Bob",
    to: "Alice",
    msg: "Hi, Alice!",
    createdAt: new Date()
  },
  {
    from: "Kaira",
    to: "Rahul",
    msg: "Hey, Rahul!",
    createdAt: new Date()
  },
  {
    from: "Kalash",
    to: "Maya",
    msg: "Hi, Maya!",
    createdAt: new Date()
  }
];

Chat.insertMany(allChats)
  .then(() => console.log("✅ Chat messages inserted"))
  .catch(err => console.error("❌ Error inserting chats:", err));
