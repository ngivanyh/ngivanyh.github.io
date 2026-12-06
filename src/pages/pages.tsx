import type { Pages } from "../types"

import Homepage from "./Homepage"
import Programs from "./Programs"
import Reading from "./Reading"
import Writing from "./Writing"

const pages: Pages = [
  { name: "Homepage", route: "/", component: <Homepage /> },
  // { name: "Programs", route: "/programs", component: <Programs /> },
  // { name: "Reading", route: "/reading", component: <Reading /> },
  // { name: "Writing", route: "/writing", component: <Writing /> }
]

export default pages