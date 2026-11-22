import type { ReactNode } from "react"
import { NavLink } from "react-router"

function Navitem({ path, children }: { path: string, children: ReactNode }) {
  return (
    <NavLink to={path}>
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  return (
    <div className="flex">
      <Navitem path="/">
        <img
          src="/src/assets/ngivanyh.png"
          alt="avatar"
          className="h-12 w-12 rounded-full! object-cover object-center"
        />
      </Navitem>
      <Navitem path="/programs">
        Programs
      </Navitem>
      <Navitem path="/writing">
        Writing
      </Navitem>
    </div>
  )
}