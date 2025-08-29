import styles from '../layout.module.css'
import Navbar from './navbar/Navbar';

function Header() {
  return (
    <div className={styles.container}>
      <Navbar />
    </div>
  );
}

export default Header;