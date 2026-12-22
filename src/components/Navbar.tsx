import { Link, NavLink } from "react-router";
import { styles, linkClass } from "./Navbar.styles";

const Navbar = () => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link to="/" className={styles.logo}>
                    Emergency<span className="text-brand-orange">App</span>
                </Link>

                <nav className={styles.nav}>
                    <NavLink to="/" className={linkClass}>Map</NavLink>
                    <NavLink to="/communication" className={linkClass}>Communication</NavLink>
                    <NavLink to="/guide" className={linkClass}>Guide</NavLink>
                </nav>

                <div className={styles.actions}>
                    <a href="#" className={styles.loginButton}>Login</a>
                    <a href="#" className={styles.registerButton}>Register</a>
                </div>
            </div>
        </header>
    )
}

export default Navbar;