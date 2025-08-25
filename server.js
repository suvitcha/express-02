import express from "express";
import cors from "cors";
const app = express();

const corsOptions = {
  origin: ["http://localhost:5173", "http://localhost:5174"],
};
app.use(cors());
app.use(express.json());

app.get("/", (_req, res, next) => {
  try {
    res.status(200).send("Hello React");
  } catch (err) {
    next(err);
  }
});

let notes = [];

app.post("/notes", (req, res) => {
  try {
    const { title, content, tags = [] } = req.body;
    const newNote = {
      id: String(notes.length + 1),
      title: title,
      content: content,
      tags: tags,
    };
    notes.push(newNote);
    res.status(201).json(newNote);
  } catch (err) {
    next(err);
  }
});

app.get("/notes", (req, res, next) => {
  try {
    res.status(200).json(notes);
  } catch (err) {
    next(err);
  }
});

app.delete("/notes/:id", (req, res, next) => {
  try {
    const noteId = req.params.id;

    const noteIndex = notes.findIndex((note) => note.id === noteId);

    if (noteIndex != -1) {
      notes.splice(noteIndex, 1);
      res.status(200).send("Member with ID");
    } else {
      res.status(404).send("Member not found.");
    }
  } catch (err) {
    next(err);
  }
});

app.put("/notes/:id", (req, res, next) => {
  try {
    const noteId = req.params.id;

    const { title, content, tags } = req.body;
    //  console.log(req.params.id);
    ///  console.log(req.body);
    const note = notes.find((n) => n.id === noteId);
    console.log(note);
    if (note) {
      if (title != undefined) note.title = title;
      if (content != undefined) note.content = content;
      if (tags != undefined) note.tags = tags;

      res.status(200).json(note);
    } else {
      res.status(404).send("Member not found.");
    }
  } catch (err) {
    next(err);
  }
});

let members = [];

app.post("/members", (req, res) => {
  const { name, lastname, position } = req.body;
  const newMember = {
    id: String(members.length + 1),
    name: name,
    lastname: lastname,
    position: position,
  };
  members.push(newMember);
  res.status(201).json(newMember);
});

app.get("/members", (req, res) => {
  res.status(200).json(members);
});

app.delete("/members/:id", (req, res) => {
  const memberId = req.params.id;

  const memberIndex = members.findIndex((member) => member.id === memberId);

  if (memberIndex != -1) {
    members.splice(memberIndex, 1);
    res.status(200).send("Member with ID");
  } else {
    res.status(404).send("Member not found.");
  }
});

app.put("/members/:id", (req, res) => {
  const memberId = req.params.id;

  const { name, lastname, position } = req.body;
  //  console.log(req.params.id);
  ///  console.log(req.body);
  const member = members.find((m) => m.id === memberId);
  console.log(member);
  if (member) {
    if (name != undefined) member.name = name;
    if (lastname != undefined) member.lastname = lastname;
    if (position != undefined) member.position = position;

    res.status(200).json(member);
  } else {
    res.status(404).send("Member not found.");
  }
});

app.use((err, req, res, next) => {
  console.error(err.status);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server runing On port ${PORT} ✈`);
});
