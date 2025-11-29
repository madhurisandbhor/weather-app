import ThemeIconButton from './ThemeIconButton'
import styled from "styled-components";

const NavBar = styled.ul`
    list-style: none;
    display: flex;
    justify-content: space-between;
    padding: 1rem 2rem;
    box-shadow: 0 2px 4px var(--box-shadow-color);
    font-size: 1.2rem;
`;

const Header = () => {
    return (
        <NavBar>
            <li>Home</li>
            <li>
                <h3>Weather Forecast</h3>
            </li>
            <li>
                <ThemeIconButton />
            </li>
        </NavBar>
    );
}

export default Header;