import { useLocation } from 'react-router';
import styles from '../layouts/layout.module.css'
import GoBackButton from '../components/GoBackButton';

function AboutApp() {
  const location = useLocation()

  return (
    <div className={styles.container}>
      <h1 className='font-extrabold mb-6'>Про додаток "Вчителі"</h1>
      <GoBackButton path={location.pathname} />
    </div>
  );
}

export default AboutApp;