import Dashboard from "./Dashboard";
import Problems from "./Problems";
import Projects from "./Projects";
import Notes from "./Notes";
import Settings from "./Settings";

function MainContent({ id }) {
  if (id === "dashboard") {
    return <Dashboard />;
  } else if (id == "problems") {
    return <Problems />;
  } else if (id == "projects") {
    return <Projects />;
  } else if (id == "notes") {
    return <Notes />;
  } else if (id === "settings") {
    return <Settings />;
  }
  return <div>Section not found</div>;
}

export default MainContent;
