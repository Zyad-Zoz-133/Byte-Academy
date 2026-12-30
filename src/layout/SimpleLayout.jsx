import { Outlet } from "react-router";
import Header from "./header";
export default function SimpleLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}