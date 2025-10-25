import React, { useState, FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { adicionar } from '../../store/reducers/contatos'; // Importa a action
import { Form, Campo, BotaoAdicionar } from './styles';

const FormularioAdicionar = () => {
    const dispatch = useDispatch();
    // Estados locais para os campos do formulário
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');

    // Função para lidar com o envio do formulário
    const adicionarContatoHandler = (evento: FormEvent) => {
        evento.preventDefault(); // Impede o recarregamento da página

        // Verifica se os campos não estão vazios (validação simples)
        if (nome && email && telefone) {
            // Dispara a action 'adicionar' com os dados
            dispatch(
                adicionar({
                    nome,
                    email,
                    telefone,
                })
            );
            // Limpa os campos após adicionar
            setNome('');
            setEmail('');
            setTelefone('');
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    };

    return (
        <Form onSubmit={adicionarContatoHandler}>
            <Campo
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                type="text"
                placeholder="Nome completo"
            />
            <Campo
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="E-mail"
            />
            <Campo
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                type="tel"
                placeholder="Telefone"
            />
            <BotaoAdicionar type="submit">Adicionar</BotaoAdicionar>
        </Form>
    );
};

export default FormularioAdicionar;