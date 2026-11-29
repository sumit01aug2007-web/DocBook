import {useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext.jsx";
export default function Register(){
 const [form,setForm]=useState({name:"",email:"",password:""}),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const {register}=useAuth(),navigate=useNavigate();
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();setError("");setBusy(true);try{await register(form);navigate("/dashboard");}catch(err){setError(err.message);}finally{setBusy(false);}};
 return <section className="card"><p className="eyebrow">GET STARTED</p><h1>Create account</h1><form onSubmit={submit}>
 <label>Full name</label><input name="name" value={form.name} onChange={change} minLength="2" required/>
 <label>Email</label><input name="email" type="email" value={form.email} onChange={change} required/>
 <label>Password (minimum 8 characters)</label><input name="password" type="password" value={form.password} onChange={change} minLength="8" required/>
 {error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?"Creating...":"Register"}</button></form>
 <p className="muted">Already registered? <Link to="/login">Login</Link></p></section>;
}
