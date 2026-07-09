import TaskForm from "../../components/task-form";
import TaskTable from "../../components/task-table";

const Crud = () => {
  return (
    <div className="p-5 md:p-10 max-w-7xl max-auto">
      <TaskForm />

      <TaskTable />
    </div>
  );
};

export default Crud;
