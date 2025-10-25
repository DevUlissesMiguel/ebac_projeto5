import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Contato } from '../../types'; // Importa o tipo

// Define o tipo do estado inicial
type ContatosState = {
    itens: Contato[];
};

const initialState: ContatosState = {
    itens: [
        // Exemplo inicial (opcional)
        { id: 1, nome: 'Ana Silva', email: 'ana@email.com', telefone: '11 98765-4321' },
        { id: 2, nome: 'Bruno Costa', email: 'bruno@email.com', telefone: '21 91234-5678' }
    ],
};

const contatosSlice = createSlice({
    name: 'contatos',
    initialState,
    reducers: {
        // Ação para remover um contato pelo ID
        remover: (state, action: PayloadAction<number>) => {
            state.itens = state.itens.filter((contato) => contato.id !== action.payload);
        },
        // Ação para adicionar um novo contato
        // Usamos 'Omit<Contato, 'id'>' porque o ID será gerado aqui
        adicionar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
            const ultimoContato = state.itens[state.itens.length - 1];
            const novoId = ultimoContato ? ultimoContato.id + 1 : 1; // Gera um ID simples
            state.itens.push({
                id: novoId,
                ...action.payload, // Adiciona nome, email, telefone
            });
        },
        // Ação para editar um contato existente
        editar: (state, action: PayloadAction<Contato>) => {
            const indexDoContato = state.itens.findIndex(c => c.id === action.payload.id);
            if (indexDoContato >= 0) {
                state.itens[indexDoContato] = action.payload; // Substitui o contato antigo pelo novo
            }
        },
    },
});

export const { remover, adicionar, editar } = contatosSlice.actions;
export default contatosSlice.reducer;