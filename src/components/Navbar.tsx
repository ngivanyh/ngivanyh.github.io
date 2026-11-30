import type { ReactNode } from "react"
import { NavLink } from "react-router"

import type { Pages } from "../types"

function Navitem({ path, children } : { path: string, children: ReactNode }) {
  return (
    <NavLink to={path}>
      {children}
    </NavLink>
  )
}

export default function Navbar({ pages } : { pages: Pages }) {
  return (
    <div className="flex">
      {pages.map(page => (
        <Navitem key={page.route} path={page.route}>
          {page.route === "/" ? (
            <img
              src="/src/assets/ngivanyh.png"
              alt="avatar"
              className="h-12 w-12 rounded-full! object-cover object-center"
            />
          ) : (
            page.name
          )}
        </Navitem>
      ))}
    </div>
  )
}