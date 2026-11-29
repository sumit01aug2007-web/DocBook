import {createContext,useContext,useEffect,useState} from "react";
import {apiRequest} from "../api.js";
const AuthContext=createContext(null),KEY="docbook_refresh_token";
export const AuthProvider=({children})=>{
 const [user,setUser]=useState(null),[accessToken,setAccessToken]=useState(null),[loading,setLoading]=useState(true);
 const clear=()=>{setUser(null);setAccessToken(null);localStorage.removeItem(KEY);};
 const save=data=>{setUser(data.user||null);setAccessToken(data.accessToken||null);if(data.refreshToken)localStorage.setItem(KEY,data.refreshToken);};
 useEffect(()=>{
  const restore=async()=>{
   const token=localStorage.getItem(KEY);
   if(!token){setLoading(false);return;}
   try{
    const refreshed=await apiRequest("/auth/refresh",{method:"POST",body:JSON.stringify({refreshToken:token})});
    localStorage.setItem(KEY,refreshed.refreshToken);setAccessToken(refreshed.accessToken);
    const me=await apiRequest("/auth/me",{headers:{Authorization:`Bearer ${refreshed.accessToken}`}});
    setUser(me.user);
   }catch{clear();}finally{setLoading(false);}
  };restore();
 },[]);
 const register=async form=>{const data=await apiRequest("/auth/register",{method:"POST",body:JSON.stringify(form)});save(data);return data;};
 const login=async form=>{const data=await apiRequest("/auth/login",{method:"POST",body:JSON.stringify(form)});save(data);return data;};
 const logout=async()=>{
  const token=localStorage.getItem(KEY);
  try{if(token)await apiRequest("/auth/logout",{method:"POST",body:JSON.stringify({refreshToken:token})});}
  finally{clear();}
 };
 return <AuthContext.Provider value={{user,accessToken,loading,register,login,logout}}>{children}</AuthContext.Provider>;
};
export const useAuth=()=>{const value=useContext(AuthContext);if(!value)throw new Error("useAuth must be inside AuthProvider");return value;};
