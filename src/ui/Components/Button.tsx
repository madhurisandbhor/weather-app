import styled from "styled-components";

type ButtonProps = {
    children: React.ReactNode;
    onClick: React.MouseEventHandler<HTMLButtonElement>;
};

const ButtonComponent = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 0.5rem;
    border: none;
    height: auto;
    background-color: transparent;
    &:hover {
         background-color: var(--hover-bg-color);
     }
    `;

const Button = ({ onClick, children, ...rest }: ButtonProps) => {
    return (
        <ButtonComponent onClick={onClick} {...rest}>
            {children}
        </ButtonComponent>

    );
}

export default Button;
export type { ButtonProps };