import Counter from "./pages/counter/counter";
import Crud from "./pages/crud";
import UserListC from "./pages/user-list/user-list-c";
import UserListU from "./pages/user-list/user-list-u";

const App = () => {
  return (
    <div className="p-5 md:p-10 max-w-7xl mx-auto">
      <UserListU />
    </div>
  );
};

export default App;
