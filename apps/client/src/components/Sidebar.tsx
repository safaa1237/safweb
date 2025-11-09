import Cherries from "../assets/icons/cherries.svg";
import "../styles/sidebar.scss";
import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { Sun, Moon } from "lucide-react";

const Sidebar = () => {
    const location = useLocation();
    const [closeMenu, setcloseMenu] = useState(true);

    const handleMouseEnter = () => {
        setcloseMenu(false);
    };
    const handleMouseLeave = () => {
        setcloseMenu(true);
    };

    return (
        <div className={closeMenu ? "sidebar closed" : "sidebar "} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <div className={closeMenu ? "logoContainer closed" : "logoContainer"}>
                <img src={Cherries} alt="icon" className="logo" />
                <h2 className="title">safWeb </h2>
            </div>
            <div className={closeMenu ? "contentsContainer closed" : "contentsContainer"}>
                <ul>
                    <li className={location.pathname === "/" ? "closed" : ""}>
                        <NavLink className={"link"} to="/">
                            <Moon />
                            Main
                        </NavLink>
                    </li>
                    <li className={location.pathname === "/cv" ? "closed" : ""}>
                        <NavLink className={"link"} to="/cv">
                            <Sun />
                            About
                        </NavLink>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;
