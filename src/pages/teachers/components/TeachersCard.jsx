import styles from './TeacherCard.module.css'

function TeachersCard({ teacher, onSelect, isSelected }) {
  return (
    <div className={isSelected ? styles.card_selected : styles.card}>
      <div className='flex gap-x-2.5 items-center'>
        <figure className="aspect-square overflow-hidden h-48 rounded-[50%] bg-gray-800">
          <img className="object-cover h-full w-full" src={teacher.photo} alt="Image" />
        </figure>
        <div>
          <p className='text-2xl font-bold'>{teacher.name}</p>
          <p className='text-gray-400'><span className='font-bold'>Предмет: </span>{teacher.subject}</p>
        </div>
      </div>
      <div>
        {onSelect ? <button onClick={() => onSelect(teacher.id)}>{isSelected ? 'Вибрано' : 'Вибрати на збори'}</button> : null}
      </div>
    </div>
  );
}

export default TeachersCard;