import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/slices/TasksSlice";

function NoteForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) return;

    dispatch(
      addTask({
        id: Date.now(),
        title,
        description,
      })
    );

    setTitle("");
    setDescription("");
  };

  return (
    <div>
      <h2>Nueva nota</h2>
      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleSubmit}>Agregar nota</button>
    </div>
  );
}

export default NoteForm;