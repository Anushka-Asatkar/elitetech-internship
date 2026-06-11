import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden">

      {/* Sidebar controls its own width via internal class */}
      <Sidebar open={open} />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-auto">
        <Navbar toggle={() => setOpen(!open)} />
        <div className="p-6 bg-gray-100 min-h-screen">
          {children}
        </div>
      </div>

    </div>
  );
}