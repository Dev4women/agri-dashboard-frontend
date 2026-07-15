import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../services/auth";
import { logoutSuccess } from "../store/authSlice";

function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn, name } = useSelector((state) => state.auth);

  function handleLogout() {
    logout();
    dispatch(logoutSuccess());
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
  <span>🌾 Dashboard Agricole</span>
</Link>
      <div className="nav-links">
        {isLoggedIn ? (
          <>
            <span className="nav-name">{name}</span>
            <button onClick={handleLogout} className="btn-logout">
              Déconnexion / Logout / تسجيل الخروج
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;