
import React, { createContext, useState } from "react"
import { useContext } from "react";


const AuthContext = createContext();

//provider 

export const AuthProvider = ({children}) =>{
const tokenfetch = localStorage.getItem("accessToken");
const [token, setToken] = useState(tokenfetch);
const islogin = !!token;


const API = import.meta.env.VITE_API_URL;

const LocalStorageToken=(usertoken)=>{
    try {
        setToken(usertoken);
         return localStorage.setItem("accessToken",usertoken);
    } catch (error) {
        throw new Error("login error",error);
        
    }
}


const userLogout =  ()=>{
    try {

         localStorage.removeItem("accessToken");
         setToken(null);


    } catch (error) {
        throw new Error("logout failed",error);
        
    }
};

 return (<AuthContext.Provider value={{API ,LocalStorageToken,userLogout,islogin}} >
    {children}
    </AuthContext.Provider>)
 

};

// consumer
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = ()=>{
    const authContent = useContext(AuthContext);

    return authContent;
}


