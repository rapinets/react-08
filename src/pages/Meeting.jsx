import { useLocation } from "react-router";
import TeachersCard from "./teachers/components/TeachersCard";
import styles from '../layouts/layout.module.css'
import GoBackButton from "../components/GoBackButton";

function Meeting() {
  const { state } = useLocation()
  const location = useLocation()

  let infoContent, cardsContent
  if (state?.teachers) {
    infoContent = (
      <div className="rounded-lg p-1 bg-blue-500 text-blue-900 mb-4">{`Список вчителів (${state.teachers.length}) для виклику на збори:`}</div>
    )
    cardsContent = (
      <ul className="flex flex-col gap-y-4 mb-6">
        {state.teachers.map((teacher) => (
          <li key={teacher.id}>
            <TeachersCard teacher={teacher} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className={styles.container}>
      <div className="rounded-2xl bg-gray-900 p-6">
        <h1 className="font-extrabold mb-4">Учасники зборів</h1>
        {infoContent}
        {cardsContent}
        <GoBackButton path={location.pathname} />
      </div>
    </div>
  );
}

export default Meeting;