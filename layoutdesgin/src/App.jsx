import { useState } from 'react'
import './App.css'


function App() {

  const [sideBarOpen, setsidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const NavItems = [
    { Name: "Dashboard", Icon: "🏠" },
    { Name: "Project", Icon: "🗂️" },
    { Name: "Calender", Icon: "📅" },
    { Name: "Document", Icon: "📄" },
    { Name: "Reports", Icon: "📜" }
  ];

  return (
    <>
      <div className={`${darkMode ? "dark" : ""}`}>
        <div className="flex bg-gray-100 dark:bg-gray-900 h-screen">

          {/* Sidebar */}
          <div className={`fixed bg-white dark:bg-gray-800 w-64 h-screen shadow transition-transform 
            ${sideBarOpen ? "translate-x-0" : "-translate-x-64"} 
            lg:translate-x-0 lg:static`}>

            <div className="p-4 flex justify-between border-b dark:border-gray-700">
              <div className="text-xl font-bold dark:text-white">LOGO</div>
              <button className="lg:hidden text-gray-700 dark:text-gray-200"
                onClick={() => setsidebarOpen(false)}>X</button>
            </div>

            <div className="p-2 space-y-2">
              {NavItems.map((Item, index) => (
                <div key={index}
                  className="flex gap-3 items-center p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
                  <div className="text-xl">{Item.Icon}</div>
                  <div className="text-lg dark:text-white">{Item.Name}</div>
                </div>
              ))}

              {/* Dark Mode Button */}
              <div className="flex text-2xl p-4">
                <button
                  className="p-2 bg-gray-800 text-white rounded-full"
                  onClick={() => setDarkMode(!darkMode)}
                >
                  {darkMode ? "☀️" : "🌙"}
                </button>
              </div>

            </div>
          </div>

          {/* Main Content */}
          <main className="flex-1">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 flex justify-between p-4 shadow-sm">
              <button className="lg:hidden text-xl" onClick={() => setsidebarOpen(true)}>☰</button>
              <h1 className="text-2xl font-bold dark:text-white">Dashboard</h1>
              <div className="bg-gray-300 w-10 h-10 rounded-full"></div>
            </header>

            {/* Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 dark:bg-gray-900">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-6 shadow-lg rounded-lg">
                  <h2 className="text-xl font-bold dark:text-white">Card</h2>
                  <p className="text-gray-700 dark:text-gray-300 mt-2">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              ))}
            </div>

          </main>
        </div>
      </div>
    </>
  );
}


export default App
