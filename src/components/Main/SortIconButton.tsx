import { useContext } from "react";
import SortIconComponent from "src/ui/Icons/SortIcon";
import ThemeContext from "src/contexts/ThemeContext";
import Button, { type ButtonProps } from "src/ui/Components/Button";
import type { SortDirection } from "./types";
import styled from "styled-components";

const SortWrapper = styled.span<{ $direction: SortDirection }>`
    display: inline-flex;
    transform: ${props => props.$direction === 'asc' ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

type SortIconButtonProps = Omit<ButtonProps, "children"> & {
    direction: SortDirection;
};

const SortIconButton = ({ direction, ...props }: SortIconButtonProps) => {
    const { theme } = useContext(ThemeContext);

    return (
        <Button {...props}>
            <SortWrapper $direction={direction}>
                <SortIconComponent color={theme === 'dark' ? "white" : "black"} size='1.5rem' />
            </SortWrapper>
        </Button>

    );
}

export default SortIconButton;
export type { SortIconButtonProps };