import { useLocation } from 'react-router';
import GoBackButton from '../components/GoBackButton';
import styles from '../layouts/layout.module.css'
import style404 from './Page404.module.css'

function Page404() {
  const location = useLocation()

  return (
    <div className={style404.main_block}>
      <div className={style404.btn_block}>
        <GoBackButton path={location.pathname} />
      </div>
    </div>

  );
}

export default Page404;