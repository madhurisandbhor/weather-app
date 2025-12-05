import styled from 'styled-components';

const Message = styled.span<{ $error?: boolean; }> `
    text-align: center;
    padding: 0 1rem;
    color:  ${({ $error }) => $error ? 'var(--error-text-color)' : 'var(--primary-text-color)'};
`;

export default Message;