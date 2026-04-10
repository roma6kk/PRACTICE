const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors(
  {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }
));
app.use(express.json());
const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Doe" },
  { id: 3, name: "John Smith" },
  { id: 4, name: "Jane Smith" },
]

app.get("/", (req, res) => {
  res.send("Hello World");
})

app.get("/api/v1/users", (req, res) => {
  res.json(users);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});