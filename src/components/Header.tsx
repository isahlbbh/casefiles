import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>CASEFILES</h1>
      <nav className={styles.nav}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/cases">Cases</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
