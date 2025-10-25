import styled from 'styled-components';

export const ItemContato = styled.li`
  padding: 16px;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 16px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Info = styled.p`
  font-size: 1rem;
  color: #555;
  line-height: 1.4;

  strong {
    color: #333;
    margin-right: 5px;
  }
`;

export const Acoes = styled.div`
  margin-top: 12px;
  display: flex;
  gap: 10px;
`;

// Botões genéricos
const Botao = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 0.9rem;
`;

export const BotaoEditar = styled(Botao)`
  background-color: #ffc107;
  color: #333;

  &:hover {
    background-color: #e0a800;
  }
`;

export const BotaoRemover = styled(Botao)`
  background-color: #dc3545;
  color: white;

  &:hover {
    background-color: #c82333;
  }
`;

export const BotaoSalvar = styled(Botao)`
  background-color: #28a745;
  color: white;

  &:hover {
    background-color: #218838;
  }
`;

export const BotaoCancelar = styled(Botao)`
  background-color: #6c757d;
  color: white;

  &:hover {
    background-color: #5a6268;
  }
`;

// Estilo para os campos de edição
export const CampoEdicao = styled.input`
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  font-size: 1rem;
`;