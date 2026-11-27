import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1>
        <NavLink to="/" style={{ color: "white", textDecoration: "none" }}>
          ✈️ Travel Agency
        </NavLink>
      </h1>

      <nav className={styles.nav}>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? styles.activeLink : ""
          }
        >
          Accueil
        </NavLink>

        <NavLink
          to="/destinations"
          className={({ isActive }) =>
            isActive ? styles.activeLink : ""
          }
        >
          Destinations
        </NavLink>

        <NavLink
          to="/apropos"
          className={({ isActive }) =>
            isActive ? styles.activeLink : ""
          }
        >
          À propos
        </NavLink>

        <NavLink
          to="/reservation"
          className={({ isActive }) =>
            isActive ? styles.activeLink : ""
          }
        >
          Réservation
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? styles.activeLink : ""
          }
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
