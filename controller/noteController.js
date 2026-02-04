import Notes from "../database/notesModel.js";

import Notes from "../database/notesModel";

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const Title = title.trim();
    const Content = content.trim();

    if (!Title || !Content)
      return res.status(400).json({ message: "fields are required" });

    const rateLim = new Date(Date.now() - 60 * 1000);

    const count = await Notes.countDocuments({
      createdAt: { $gte: rateLim },
    });

    if (count >= 5)
      return res.status(429).json({ message: "rate limit exceeded" });

    const Note = await Notes.create({ title: Title, content: Content });
    return res.status(200).json(Note);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};



export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const note = await Notes.findById(id);
    if (!note) return res.status(404).json({ message: "note not found" });

    let c = false;

    if (title ) {
      const Title = title.trim();
      if (Title && Title !== note.title) {
        note.title = Title;
        c = true;
      }
    }

    if (content ) {
      const Content = content.trim();
      if (Content && Content !== note.content) {
        note.content = Content;
        c = true;
      }
    }

    if (!c)
      return res.status(400).json({ message: "no changes detected" });

    await note.save();
    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await Notes.find();
    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};


export const searchNotes = async (req, res) => {
  try {
    const { q } = req.query;

    const Query = q.trim();
    if (!Query) return res.status(400).json({ message: "search required" });

    const notes = await Notes.find({
      $or: [
        { title: { $regex: Query, $options: "i" } },
        { content: { $regex: Query, $options: "i" } },
      ],
    });

    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};