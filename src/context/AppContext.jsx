import { createContext, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from 'axios'
axios.defaults.withCredentials=true; // this allows sending cookies
axios.defaults.baseURL= import.meta.env.VITE_BACKEND_URL; // setting default backend url

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const navigate= useNavigate()
  const [showUserForm, setShowUserForm] = useState(false);
  const[searchQuery, setSearchQuery]= useState('')
  const [formData, setFormData]= useState({
    name:'',
    balance:''
  })
  const [users, setUsers]= useState([])
  const [filteredAcc, setFilteredAcc]= useState([])
  const [deposit, setDeposit]= useState(false)
  const [withdraw, setWithdraw]= useState(false)



  const value = {
    navigate, showUserForm, setShowUserForm, searchQuery, setSearchQuery,toast, formData, setFormData, users, setUsers, filteredAcc, setFilteredAcc, deposit, setDeposit, withdraw, setWithdraw
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};
