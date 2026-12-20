import { FaTasks, FaChartPie, FaPlusCircle } from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">TaskFlow</h2>

      <nav>
        <a href="#" className="active">
          <FaChartPie /> Dashboard
        </a>

        <a href="#">
          <FaTasks /> My Tasks
        </a>

        <a href="#">
          <FaPlusCircle /> Add Task
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;