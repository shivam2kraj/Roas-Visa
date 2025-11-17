// __define-ocg__
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

const Layout: React.FC = () => {
      const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
      <Sidebar open={open} setOpen={setOpen}/>
      <div className="flex-1 flex flex-col">
        <Topbar open={open} setOpen={setOpen} />
        <main className="flex-1 overflow-auto p-">
          <Outlet />
        </main>
      </div>
       {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}  /* closes sidebar */
        ></div>
      )}
    </div>
  );
};

export default Layout;
