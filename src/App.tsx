import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div>
      <h1>Gestor de Notas</h1>
      <Sidebar />
      <NoteForm />
      <NoteList />
    </div>
  );
}

export default App;