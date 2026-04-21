import {Link} from "react-router-dom";

import './Head.css';

const Head = () => {
    return (
        <header className="head">
            <nav className="head__nav">
                <ul className="head__nav-list">
                    <li className="head__nav-link">
                        <Link 
                            to="/"
                            className="head__nav-link-item"
                        >
                            Новости
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/about"
                            className="head__nav-link-item"
                        >
                            О проекте
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/contacts"
                            className="head__nav-link-item"
                        >
                            Контакты
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Head;