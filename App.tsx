import React from 'react';
import FormularioAdicionar from './components/FormularioAdicionar';
import ListaContatos from './components/ListaContatos';

function App() {
    return (
        <div className="container">
            <h1>Lista de Contatos</h1>
            <FormularioAdicionar />
            <ListaContatos />
        </div>
    );
}

export default App;