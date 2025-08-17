import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";

export default function Home() {
  return (
    <div className="h-[100vh] flex flex-col">
    <Header />
    <div className="flex h-full">
      <Sidebar />
      <TaskList />
    </div>
    </div>
  );
}
