import { useUser } from "../providers/UserProvider";
import { useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    // Not logged in, return nothing
    return null;
  }

  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between", padding: "1rem" }}>
        <span>Welcome, {user.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
