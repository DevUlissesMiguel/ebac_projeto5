import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store'; // Importa o tipo do estado global
import Contato from '../Contato'; // Importa o componente filho
import { Lista, TituloLista } from './styles';

const ListaContatos = () => {
    // Busca a lista de contatos do estado global do Redux
    const { itens } = useSelector((state: RootState) => state.contatos);

    return (
        <>
            <TituloLista>Meus Contatos ({itens.length})</TituloLista>
            <Lista>
                {itens.map((contato) => (
                    // Renderiza um componente Contato para cada item no array
                    // Passa o objeto 'contato' como prop
                    <Contato key={contato.id} contato={contato} />
                ))}
            </Lista>
        </>
    );
};

export default ListaContatos;