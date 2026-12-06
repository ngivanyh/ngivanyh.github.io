import { useContext } from "react";

import BaseContent from "../components/BaseContent";
import themeClasses, { flexCenter } from "../styles";
import Avatar from "../components/Avatar";
import { AppContext } from "../components/AppContext";

function Homepage() {
  const { theme } = useContext(AppContext)

  return (
    <BaseContent className={flexCenter}>
      <div className="flex items-center gap-4">
        <Avatar size={20} imagePath="/src/assets/ngivanyh.png" />
        <div className={`lg:w-200 ${themeClasses.text[theme]}`}>
          Eius et ea perspiciatis corrupti. Qui beatae voluptas possimus a in nesciunt repellendus. Incidunt vero est possimus autem consequatur id. Officiis a quis adipisci ut nihil eum. Est mollitia quam porro quis non provident velit.
        </div>
      </div>
    </BaseContent>
  )
}

export default Homepage
