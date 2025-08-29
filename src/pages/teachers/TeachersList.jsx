import { useEffect, useState } from "react";
import useTeachersApi from "../../hooks/useTeachersApi";
import Loader from '../../layouts/components/Loader/Loader'
import TeachersCard from "./components/TeachersCard";
import styles from '../../layouts/layout.module.css'
import { Link, useNavigate } from "react-router";
import frontRoutes from '../../routes/frontRoutes'
import styles2 from './TeachersList.module.css'

function TeachersList() {
  const { data: teachersList, loading, error, fetchTeachers, handleDelete } = useTeachersApi()
  const [selectedTeachersId, setSelectedTeachersId] = useState([])
  const navigate = useNavigate()

  useEffect(() => { fetchTeachers() }, [fetchTeachers])

  function goToMeeting() {
    navigate(frontRoutes.navigate.meeting, {
      state: {
        teachers: teachersList.filter((teacher) =>
          selectedTeachersId.includes(teacher.id)
        ),
      },
    })
  }

  function addTeacher() {
    navigate(frontRoutes.navigate.teachers.add)
  }

  const onSelect = (id) => {
    if (selectedTeachersId.includes(id)) {
      setSelectedTeachersId((prev) => prev.filter((tId) => tId !== id))
    }
    else {
      setSelectedTeachersId((prev) => [...prev, id])
    }
  }

  if (loading) {
    return (<div className={styles.container}><Loader /></div>)
  }
  if (error) {
    return (<div className="text-red-700">Error: {error}</div>)
  }

  return (
    <div className={styles.container}>
      <div className="flex gap-x-1 justify-between mb-5">
        <button onClick={() => addTeacher()}>Додати нового вчителя</button>
        <button onClick={() => goToMeeting()}>{`Викликати ${selectedTeachersId.length} вчителів на збори`}</button>
      </div>
      <ul className="flex flex-col gap-y-11">
        {teachersList.map((teacher) => (
          <li key={teacher.id} className="flex flex-col gap-y-2">
            <TeachersCard teacher={teacher} onSelect={onSelect}
              isSelected={selectedTeachersId.includes(teacher.id)}
            />
            <div className="flex gap-x-3">
              <Link className={styles2.edit_btn} to={frontRoutes.navigate.teachers.edit(teacher.id)}>Редагувати</Link>
              <button onClick={() => handleDelete(teacher.id)}>Видалити</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TeachersList;