import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navigation({ items }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav id="main-nav" className="nav-container">
            <div className="nav-glass">
                <div className="nav-header">
                    <h2 className="nav-title">NIRD</h2>
                    <button
                        id="nav-toggle"
                        className={`nav-toggle ${isOpen ? 'active' : ''}`}
                        onClick={toggleMenu}
                        aria-label="Toggle navigation"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
                <ul className={`nav-menu ${isOpen ? 'active' : ''}`} id="nav-menu">
                    {items.map((item) => (
                        <li key={item._id}>
                            {item.isExternal ? (
                                <a
                                    href={item.url}
                                    className={`nav-link ${!item.isExternal ? 'active' : ''}`}
                                >
                                    {item.icon} {item.label}
                                </a>
                            ) : (
                                <Link
                                    to={item.url}
                                    className="nav-link active"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.icon} {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navigation;
