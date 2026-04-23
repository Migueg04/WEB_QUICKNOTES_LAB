import { useSelector, useDispatch } from "react-redux";
import { deleteTask } from "../redux/slices/TasksSlice";

function NoteList() {
  const notes = useSelector((state) => state.task.tasksList);
  const dispatch = useDispatch();

  if (notes.length === 0) {
    return <p>No hay notas aún.</p>;
  }

  return (
    <div>
      <h2>Notas guardadas</h2>
      {notes.map((note) => (
        <div key={note.id}>
          <strong>{note.title}</strong>
          <p>{note.description}</p>
          <button onClick={() => dispatch(deleteTask(note.id))}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}

export default NoteList;