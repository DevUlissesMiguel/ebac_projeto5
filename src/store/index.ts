import { configureStore } from '@reduxjs/toolkit';
import contatosReducer from './reducers/contatos'; // Importa o reducer

export const store = configureStore({
    reducer: {
        contatos: contatosReducer, // Registra o reducer
    },
});

// Tipagem para o estado global (RootState) e para o dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;