import { useLocation } from 'react-router';
import GoBackButton from '../components/GoBackButton';
import styles from '../layouts/layout.module.css'

function AboutDev() {
  const location = useLocation()

  return (
    <div className={styles.container}>
      <div className="rounded-2xl bg-gray-900 p-6">
        <h1 className='font-extrabold mb-6'>Про розробника</h1>
        <GoBackButton path={location.pathname} />
      </div>
    </div>
  );
}

export default AboutDev;