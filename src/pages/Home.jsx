import { Link } from 'react-router';
import styles from '../layouts/layout.module.css'
import frontRoutes from '../routes/frontRoutes';

function Home() {
  return (
    <div className={styles.container}>
      <div className='py-10'>
        <h1 className="font-extrabold mb-4">Ласкаво просимо до додатку "ВЧИТЕЛІ"!</h1>
        <p className='text-lg text-gray-400 mb-5'>Цей додаток допоможе вам керувати інформацією про вчителів та викликати їх на збори</p>
        <div className='flex justify-end gap-x-4'>
          <Link className={styles.button} to={frontRoutes.pages.teachers.index}>Переглянути вчителів</Link>
          <Link className={styles.button} to={frontRoutes.pages.meeting}>Переглянути список для зборів</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;