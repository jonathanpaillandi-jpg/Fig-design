import { Outlet } from "react-router";
import { Navigation } from "./Navigation";

export function Root() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
