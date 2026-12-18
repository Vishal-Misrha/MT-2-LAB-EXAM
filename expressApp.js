import express from "express";

const app = express();
const PORT = 4000;
app.use(express.json());
let students = [
  {
    id: 1,
    name: "Aarav Mehta",
    department: "CSE",
    city: "Delhi",
    marks: 78,
    attendance: 85
  },
  {
    id: 2,
    name: "Neha Singh",
    department: "IT",
    city: "Noida",
    marks: 91,
    attendance: 92
  },
  {
    id: 3,
    name: "Rohan Gupta",
    department: "CSE",
    city: "Gurugram",
    marks: 54,
    attendance: 60
  }
];
app.get("/", (req, res) => {
  res.status(200).send(`
    <html>
      <head><title>Student Records</title></head>
      <body>
        <h1>Welcome to the College Department Student Record Management System</h1>
        <p>Use the API endpoints to manage student records.</p>
      </body>
    </html>
  `);
});
app.get("/about", (req, res) => {
  res.status(200).send(`
    <html>
      <head><title>About</title></head>
      <body>
        <h1>College Name: ABC Institute of Technology</h1>
        <p>Office Timings: 9:00 AM – 5:00 PM (Monday to Friday)</p>
      </body>
    </html>
  `);
});
app.get("/students/count", (req, res) => {
  res.status(200).json({ total: students.length });
});
app.get("/students", (req, res) => {
  res.status(200).json(students);
});
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});
app.post("/students", (req, res) => {
  const { id, name, department, city, marks, attendance } = req.body;

  if (
    id === undefined ||
    !name ||
    !department ||
    !city ||
    marks === undefined ||
    attendance === undefined
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }
  if (typeof marks !== "number" || marks < 0 || marks > 100) {
    return res.status(400).json({ message: "Marks must be a number between 0 and 100" });
  }
  const exists = students.find(s => s.id === id);
  if (exists) {
    return res.status(409).json({ message: "Student with this id already exists" });
  }

  const newStudent = { id, name, department, city, marks, attendance };
  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });
});
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
  const { name, department, city, marks, attendance } = req.body;

  students[index] = {
    id: students[index].id, 
    name: name ?? students[index].name,
    department: department ?? students[index].department,
    city: city ?? students[index].city,
    marks: marks ?? students[index].marks,
    attendance: attendance ?? students[index].attendance
  };

  res.status(200).json({
    message: "Student updated successfully",
    student: students[index]
  });
});
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(index, 1)[0];

  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent
  });
});
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  res.status(500).json({ message: "Internal Server Error" });
});
app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});