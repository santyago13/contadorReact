import Bienvenidos from "./components/Bienvenidos";
import TeoriaComponentes from "./components/TeoriaComponentes";

function App() {
  // Aquí puedes agregar más lógica o componentes según sea necesario
  return (
    <main className="container my-5">
      <h1>Hola mundo</h1>
      <Bienvenidos />
      <TeoriaComponentes comision='Web 13'/>
    </main>
  );
}

export default App;
