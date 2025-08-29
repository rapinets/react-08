import { useNavigate } from "react-router";
import frontRoutes from "../routes/frontRoutes";

function GoBackButton({ path }) {
  const navigate = useNavigate()

  const goTeachersList = () => { navigate(frontRoutes.navigate.teachers.index) }

  const goHome = () => { navigate(frontRoutes.pages.home) }

  let content
  if (path === '/meeting') {
    content = (
      <button onClick={() => goTeachersList()}>Повернутися до списку вчителів</button>
    )
  }
  if (path === '/about-app' || path === '/about-dev') {
    content = (
      <button onClick={() => goHome()}>На головну</button>
    )
  }

  return (<>{content}</>);
}

export default GoBackButton;