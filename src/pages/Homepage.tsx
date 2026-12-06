import BaseContent from "../components/BaseContent";
import useThemeClasses, { flexCenter } from "../styles";
import Avatar from "../components/Avatar";
import Link from "../components/Link";

function Homepage() {
  const { themeTextColor } = useThemeClasses()

  return (
    <BaseContent className={flexCenter}>
      <div className="flex items-center gap-4">
        <Avatar size={30} imagePath="/src/assets/ngivanyh.png" />
        <div className={`lg:w-200 ${themeTextColor}`}>
          Hello! My name is Ivan. I am a programmer who's still learning the ropes of DSA, web development, and more.
          I put my code on my <Link to="https://github.com/ngivanyh">Github</Link>, unsurprisingly, the source code of this
          webpage is also on Github. Besides that, I also have an interest in reading, mostly fantasy, but I try to branch out
          every once in a while. That's all from me now, thanks for reading this short introduction of myself.
        </div>
      </div>
    </BaseContent>
  )
}

export default Homepage
