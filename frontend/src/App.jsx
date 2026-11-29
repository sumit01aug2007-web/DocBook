import {Link,Navigate,Route,Routes} from "react-router-dom";
import {useAuth} from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
function Home(){
 const {user}=useAuth();
 return <section className="hero"><p className="eyebrow">DOCTOR APPOINTMENT BOOKING</p><h1>Healthcare appointments, made simple.</h1>
 <p className="muted">Find doctors and manage appointments in one place.</p>
 {user?<Link className="button-link" to="/dashboard">Open dashboard</Link>:<div className="actions"><Link className="button-link" to="/register">Get started</Link><Link to="/login">Login</Link></div>}</section>;
}
export default function App(){
 const {user}=useAuth();
 return <div className="shell"><header><Link className="brand" to="/">DocBook</Link><nav>{user?<Link to="/dashboard">Dashboard</Link>:<><Link to="/login">Login</Link><Link to="/register">Register</Link></>}</nav></header>
 <main><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={user?<Navigate to="/dashboard"/>:<Login/>}/><Route path="/register" element={user?<Navigate to="/dashboard"/>:<Register/>}/>
 <Route element={<ProtectedRoute/>}><Route path="/dashboard" element={<Dashboard/>}/></Route><Route path="*" element={<section className="card"><h1>Page not found</h1><Link to="/">Home</Link></section>}/></Routes></main>
 <footer>DocBook · MERN Stack Capstone Project</footer></div>;
}
