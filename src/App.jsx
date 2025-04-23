import "./App.css";

import Button from "./components/Button"; // Importando o componente Button

function App() {

  return (
    <>
      <Button onClick={() => console.log("Clicado!")} isPrimary={false}>
        Clique aqui
      </Button>
    </>
  );
}

export default App;
