import { useState } from "react";

const Contador = () => {
  const [contador, setContador] = useState(0);
  //let contador = 0;
  function sumar() {
    setContador(contador + 1);
    contador++;
  }

  return (
    <section className="text-center d-flex justify-content-center">
      <div className="card w-50">
        <div class="card-body">
          <h5 class="card-title">Contador</h5>
          <p class="card-text fs-3">{contador}</p>
          <button className="btn btn-warning" onClick={sumar}>
            ➕
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contador;
