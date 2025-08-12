import Bienvenidos from "./components/Bienvenidos";
import TeoriaComponentes from "./components/TeoriaComponentes";

function App() {
  // Aquí puedes agregar más lógica o componentes según sea necesario
  const modulo = 2;

  return (
    <main className="container my-5">
      <h1>Hola mundo</h1>
      <Bienvenidos />
      <TeoriaComponentes comision='Web 13' modulo={modulo}/>
    </main>
  );
}

export default App;
