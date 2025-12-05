import ThemeIconButton from './ThemeIconButton'
import styled from "styled-components";

const NavBar = styled.ul`
    list-style: none;
    display: flex;
    position: sticky;
    top: 0;
    z-index: 10;
    justify-content: space-between;
    padding: 1rem 2rem;
    box-shadow: 0 6px 18px var(--box-shadow-color);
    font-size: 1.2rem;
    color: var(--primary-text-color);
    background: linear-gradient(135deg, #667eea, #764ba2);
`;

const NavItem = styled.li`
    display: flex;
    align-items: center;
    gap: 1rem;
`;

const Header = () => {
    return (
        <NavBar>
            <NavItem>Home</NavItem>
            <NavItem>
                <h3>Weather Forecast</h3>
            </NavItem>
            <NavItem>
                <ThemeIconButton />
            </NavItem>
        </NavBar>
    );
}

export default Header;