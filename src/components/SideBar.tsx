import { useSelector } from "react-redux";

function Sidebar() {
  const notes = useSelector((state) => state.task.tasksList);
  const total = notes.length;
  const lastNote = total > 0 ? notes[total - 1] : null;

  return (
    <div>
      <h2>Resumen</h2>
      <p>Total de notas: {total}</p>
      <p>
        Última nota:{" "}
        {lastNote ? lastNote.title : "Ninguna"}
      </p>
    </div>
  );
}

export default Sidebar;