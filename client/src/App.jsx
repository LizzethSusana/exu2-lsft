import { useState } from "react";
import SaluteController from "./modules/salute.controller";

function App() {
  const [data, setData] = useState({
    names: "",
    surnames: "",
  });

  const [result, setResult] = useState("");

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const salute = async () => {
    const response = await SaluteController.salute(data);
    setResult(response);
  };

  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Lizzeth Susana Figueroa Teran 10°B
          </a>
        </div>
      </nav>

      <div className="container mt-5">
        <h2>Saludo</h2>
        <hr />
        <div className="row">
          <div className="col-4">
            <input
              onChange={handleChange}
              name="names"
              type="text"
              placeholder="Nombres"
              className="form-control"
            />
          </div>

          <div className="col-4">
            <input
              onChange={handleChange}
              name="surnames"
              type="text"
              placeholder="Apellidos"
              className="form-control"
            />
          </div>

          <div className="col-4">
            <button onClick={salute} className="btn btn-success">
              Saludar
            </button>
          </div>
        </div>

        <br />
        <h4>{result}</h4>
      </div>
    </>
  );
}

export default App;
