import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu } from "semantic-ui-react";
import "./Header.scss";

export default function Header() {
    const Navigate = useNavigate();

    const [activeItem, setActiveItem] = useState('');
    const handleItemClick = (e, {name}) => {
        setActiveItem(name);
        if (name === 'Inicio') {
            Navigate('/inicio');
        } else if (name === 'Series') {
            Navigate('/series');
        } else if (name === 'Comics') {
            Navigate('/comics');
        }
    };


    return(
        <div className="header-menu">
         <Menu secondary>
            <Menu.Item name='Inicio' active={activeItem === 'Inicio'} onClick={handleItemClick}/>
            <Menu.Item name='Series' active={activeItem === 'Series'} onClick={handleItemClick}/>
            <Menu.Item name='Comics' active={activeItem === 'Comics'} onClick={handleItemClick}/>
         </Menu>
        </div>
    )
}