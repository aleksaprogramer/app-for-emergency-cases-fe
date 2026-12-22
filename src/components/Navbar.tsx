import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import { styles, linkClass } from "./Navbar.styles";

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();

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

                {isAuthenticated ? (
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-white">{user?.name}</span>
                        <button onClick={logout} className={styles.registerButton}>Logout</button>
                    </div>
                ) : (
                    <div className={styles.actions}>
                        <Link to="/login" className={styles.loginButton}>Login</Link>
                        <Link to="/register" className={styles.registerButton}>Register</Link>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Navbar;