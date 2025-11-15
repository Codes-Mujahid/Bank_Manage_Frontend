import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";

const Register=()=> {
    const {setShowUserForm, formData, setFormData, toast}= useContext(AppContext)
    function handleChange(e) {
        setFormData((preObj)=> (
            {...preObj, [e.target.name]: e.target.value}
        ))
    }
    const handleSubmit= async(e)=> {
        try {
            e.preventDefault();
            setShowUserForm(false)
            const res= await axios.post('/api/user/add', {
                name: formData.name,
                balance: formData.balance
            });
            if (res.data.success) {
            toast.success('Account Added!');
            setFormData({ name: "", balance: ""});
            } else {
            toast.error(res.data.message || 'Something went wrong!');
            }
            } catch (error) {
                console.log('Error:', error);
                const msg = error.response?.data?.message || error.message || 'Something went wrong!';
                toast.error(msg);
            }
    }
    return (
        <div onClick={()=> setShowUserForm(false)} className="fixed top-0 bottom-0 left-0 right-0 z-999 flex items-center justify-center text-sm text-gray-600 bg-black/50">
        <form onSubmit={handleSubmit} onClick={(e)=> e.stopPropagation()} className="bg-white text-gray-500 max-w-[340px] w-full mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
            <h2 className="text-2xl font-bold mb-9 text-center text-gray-800">New Account</h2>
            <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded gap-1 pl-2">
                <svg width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.125 13.125a4.375 4.375 0 0 1 8.75 0M10 4.375a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <input className="w-full outline-none bg-transparent py-2.5" type="text" placeholder="Name" name="name" onChange={handleChange} value={formData.name} required />
            </div>
            <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded gap-1 pl-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path 
                        d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7H14.5a3.5 3.5 0 0 1 0 7H7" stroke="#6B7280" strokeWidth="1.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                    />
                </svg>
                <input className="w-full outline-none bg-transparent py-2.5" type="number" placeholder="Initial Balance" name="balance" onChange={handleChange} value={formData.balance} required />
            </div>

            <button className="w-full mb-3 bg-green-500 hover:bg-green-600 cursor-pointer transition-all active:scale-95 py-2.5 rounded text-white font-medium">Create</button>
        </form>
        </div>

    );
};
export default Register