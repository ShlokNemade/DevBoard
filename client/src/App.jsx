import Sidebar from "./components/Sidebar";
import MainContent from "./pages/MainContent";
import { useState } from "react";

const options = [
  { id: "dashboard", title: "Dashboard" },
  { id: "problems", title: "Problems" },
  { id: "projects", title: "Projects" },
  { id: "notes", title: "Notes" },
  { id: "settings", title: "Settings" },
];

function App() {
  const [active , setActive] = useState("dashboard")
  
  return (
    <>
      <Sidebar options={options} onSectionClick={(opt)=>setActive(opt.id)}/>
      <MainContent id={active}/>
    </>
  );
}

export default App;
