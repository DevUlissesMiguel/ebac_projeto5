import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // Importa o Provider
import { store } from './store'; // Importa a store

import App from './App';
import { GlobalStyle } from './styles/GlobalStyle'; // Importa o estilo global

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <React.StrictMode>
        {/* Envolve o App com o Provider */}
        <Provider store={store}>
            <GlobalStyle /> {/* Aplica os estilos globais */}
            <App />
        </Provider>
    </React.StrictMode>
);