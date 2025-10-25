import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  gap: 16px;
  margin-bottom: 40px;
  align-items: flex-end; /* Alinha o botão com a base dos inputs */
`;

export const Campo = styled.input`
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  flex: 1; /* Faz os inputs ocuparem o espaço disponível */
  font-size: 1rem;
`;

export const BotaoAdicionar = styled.button`
  padding: 12px 24px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;

  &:hover {
    background-color: #218838;
  }
`;