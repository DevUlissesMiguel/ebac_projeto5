import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { remover, editar } from '../../store/reducers/contatos'; // Importa actions
import { Contato as ContatoModel } from '../../types'; // Renomeia para evitar conflito
import {
    ItemContato,
    Info,
    Acoes,
    BotaoEditar,
    BotaoRemover,
    BotaoSalvar,
    BotaoCancelar,
    CampoEdicao,
} from './styles';

// Define as props que o componente Contato espera receber
type Props = {
    contato: ContatoModel;
};

const Contato = ({ contato }: Props) => {
    const dispatch = useDispatch();
    // Estado local para controlar se o contato está em modo de edição
    const [estaEditando, setEstaEditando] = useState(false);

    // Estados locais para armazenar os valores editados
    const [nomeEditado, setNomeEditado] = useState('');
    const [emailEditado, setEmailEditado] = useState('');
    const [telefoneEditado, setTelefoneEditado] = useState('');

    // Efeito para atualizar os campos de edição quando o contato original mudar
    useEffect(() => {
        setNomeEditado(contato.nome);
        setEmailEditado(contato.email);
        setTelefoneEditado(contato.telefone);
    }, [contato]);

    // Função para cancelar a edição
    const cancelarEdicao = () => {
        setEstaEditando(false);
        // Restaura os valores originais nos campos
        setNomeEditado(contato.nome);
        setEmailEditado(contato.email);
        setTelefoneEditado(contato.telefone);
    };

    // Função para salvar as alterações
    const salvarEdicao = () => {
        if (nomeEditado && emailEditado && telefoneEditado) {
            dispatch(
                editar({
                    id: contato.id,
                    nome: nomeEditado,
                    email: emailEditado,
                    telefone: telefoneEditado,
                })
            );
            setEstaEditando(false); // Sai do modo de edição
        } else {
            alert('Preencha todos os campos para salvar.');
        }
    };

    return (
        <ItemContato>
            {estaEditando ? (
                // Modo de Edição
                <>
                    <CampoEdicao
                        value={nomeEditado}
                        onChange={(e) => setNomeEditado(e.target.value)}
                        placeholder="Nome completo"
                    />
                    <CampoEdicao
                        value={emailEditado}
                        onChange={(e) => setEmailEditado(e.target.value)}
                        type="email"
                        placeholder="E-mail"
                    />
                    <CampoEdicao
                        value={telefoneEditado}
                        onChange={(e) => setTelefoneEditado(e.target.value)}
                        type="tel"
                        placeholder="Telefone"
                    />
                    <Acoes>
                        <BotaoSalvar onClick={salvarEdicao}>Salvar</BotaoSalvar>
                        <BotaoCancelar onClick={cancelarEdicao}>Cancelar</BotaoCancelar>
                    </Acoes>
                </>
            ) : (
                // Modo de Exibição
                <>
                    <Info><strong>Nome:</strong> {contato.nome}</Info>
                    <Info><strong>E-mail:</strong> {contato.email}</Info>
                    <Info><strong>Telefone:</strong> {contato.telefone}</Info>
                    <Acoes>
                        <BotaoEditar onClick={() => setEstaEditando(true)}>Editar</BotaoEditar>
                        {/* Dispara a action 'remover' com o ID do contato */}
                        <BotaoRemover onClick={() => dispatch(remover(contato.id))}>
                            Remover
                        </BotaoRemover>
                    </Acoes>
                </>
            )}
        </ItemContato>
    );
};

export default Contato;