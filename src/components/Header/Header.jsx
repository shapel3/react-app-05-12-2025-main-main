import {Link} from 'react-router-dom';
import Menu from "../Menu/Menu";
import styles from './Header.module.scss';


const Header = () => {
    return (
        <header>
            <a href="logo" className={styles.logo}>logo</a>
            <Menu/>
        </header>
    );
}

export default Header;
