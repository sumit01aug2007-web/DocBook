import {useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext.jsx";
export default function Login(){
 const [form,setForm]=useState({email:"",password:""}),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const {login}=useAuth(),navigate=useNavigate();
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();setError("");setBusy(true);try{await login(form);navigate("/dashboard");}catch(err){setError(err.message);}finally{setBusy(false);}};
 return <section className="card"><p className="eyebrow">WELCOME BACK</p><h1>Login to DocBook</h1><form onSubmit={submit}>
 <label>Email</label><input name="email" type="email" value={form.email} onChange={change} required/>
 <label>Password</label><input name="password" type="password" value={form.password} onChange={change} required/>
 {error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?"Signing in...":"Login"}</button></form>
 <p className="muted">New here? <Link to="/register">Create an account</Link></p></section>;
}
