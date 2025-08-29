import { NavLink } from "react-router";
import frontRoutes from "../../../routes/frontRoutes";
import styles from './Navbar.module.css'

function Navbar() {
  return (
    <nav className="basis-3/5">
      <div className={styles.menu__body}>
        <ul className={styles.menu__list}>
          <NavLink className={({ isActive }) => (isActive ? styles.menu__link_active : styles.menu__link)} to={frontRoutes.pages.home}>Головна</NavLink>
          <NavLink className={({ isActive }) => (isActive ? styles.menu__link_active : styles.menu__link)} to={frontRoutes.pages.teachers.index} >Вчителі</NavLink>
          <NavLink className={({ isActive }) => (isActive ? styles.menu__link_active : styles.menu__link)} to={frontRoutes.pages.meeting} >Збори</NavLink>
          <NavLink className={({ isActive }) => (isActive ? styles.menu__link_active : styles.menu__link)} to={frontRoutes.pages.aboutApp} >Про додаток</NavLink>
          <NavLink className={({ isActive }) => (isActive ? styles.menu__link_active : styles.menu__link)} to={frontRoutes.pages.aboutDev} >Про розробника</NavLink>
        </ul>
      </div>
    </nav >
  );
}

export default Navbar;