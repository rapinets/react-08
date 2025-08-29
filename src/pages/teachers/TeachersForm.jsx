import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import useTeachersApi from "../../hooks/useTeachersApi";
import apiRoutes from "../../api/apiRoutes";
import styles from '../../layouts/layout.module.css'
import Loader from '../../layouts/components/Loader/Loader'

function TeachersForm() {
  const [teacher, setTeacher] = useState({ name: '', subject: '', photo: '' })
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = !!id
  const { loading, error, teacherId, getTeacherId } = useTeachersApi()

  useEffect(() => {
    if (id) getTeacherId(id)
  }, [id, getTeacherId])

  useEffect(() => {
    if (isEditing && teacherId) {
      setTeacher({
        name: teacherId.name || '',
        subject: teacherId.subject || '',
        photo: teacherId.photo || ''
      })
    }
  }, [isEditing, teacherId])

  const handleChange = (e) => {
    setTeacher((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const hendleSubmit = async (e) => {
    e.preventDefault()
    const method = isEditing ? 'PUT' : 'POST'
    const url = isEditing ? apiRoutes.updateTeacher(id) : apiRoutes.addTeacher
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(teacher), })
    navigate('/teachers')
  }

  const goTeachersList = () => { navigate(frontRoutes.navigate.teachers.index) }

  if (loading) {
    return (<div className={styles.container}><Loader /></div>)
  }
  if (error) {
    return (<div className="text-red-700">Error: {error}</div>)
  }

  return (
    <div className={styles.container}>
      <div className="rounded-2xl bg-gray-900 p-6">
        <h1 className="font-extrabold mb-6">{isEditing ? 'Редагувати вчителя' : 'Додати нового вчителя'}</h1>
        <form className="flex flex-col gap-y-2" onSubmit={hendleSubmit}>
          <label className="flex flex-col gap-y-1">
            <span className="font-bold">Ім'я:</span>
            <input className="border rounded p-1.5 text-black bg-gray-600" name="name" value={teacher.name} onChange={handleChange} type="text" placeholder="Введіть ім'я вчителя" />
          </label>
          <label className="flex flex-col gap-y-1">
            <span className="font-bold">Предмет:</span>
            <input className="border rounded p-1.5 text-black bg-gray-600" name="subject" value={teacher.subject} onChange={handleChange} type="text" placeholder="Введіть предмет викладання" />
          </label>
          <label className="flex flex-col gap-y-1">
            <span className="font-bold">Фото URL:</span>
            <input className="border rounded p-1.5 text-black bg-gray-600" name="photo" value={teacher.photo} onChange={handleChange} type="text" placeholder="Введіть URL фотографії" />
          </label>
          <div className="flex gap-x-1.5 pt-3">
            <button>{isEditing ? 'Оновити вчителя' : 'Додати вчителя'}</button>
            <button onClick={() => goTeachersList()}>Скасувати</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TeachersForm;