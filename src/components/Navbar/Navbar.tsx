import React, {useState} from 'react';
import { Link } from "react-router-dom";
import NavLogo from '../../images/small_logo.webp';
import { useTranslation } from 'react-i18next';
import './navbar-styling.css';

interface NavbarProps {
  title: string;
  links: { name: string; url: string }[];
}

const Navbar: React.FC<NavbarProps> = ({ title, links }) => {

    const [showDropdown, setShowDropdown] = useState(false);

    const { t, i18n } = useTranslation();
    const toggleLanguage = () => {
        const newLanguage = i18n.language === 'en' ? 'fr' : 'en';
        i18n.changeLanguage(newLanguage);
    };

    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
            setShowDropdown(false);
        }
    };
    
    return (
        <div className='navbar' onBlur={handleFocus}>
            <div className='navbar-logo'>
                <Link to='/'><img src={NavLogo} alt={"CSSA Logo"} /></Link>
            </div>
            <ul
                id="mobile-navigation"
                className={showDropdown ? 'navbar-links dropdown-menu active' : 'navbar-links'}
            >
                {links.map((link, index) => (
                <li className='navbar-link' key={index}>
                    <Link to={link.url} onClick={() => setShowDropdown(false)}>{t(link.name)}</Link>
                </li>
                ))}
                <button onClick={toggleLanguage}>
                    {i18n.language === 'en' ? 'FR' : 'EN'}
                </button>
            </ul>
            <button
                type="button"
                className='dropdown-button'
                onClick={toggleDropdown}
                aria-label={showDropdown ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={showDropdown}
                aria-controls="mobile-navigation"
            >
                &#9776;
            </button>
        </div>
    );
};

export default Navbar;
