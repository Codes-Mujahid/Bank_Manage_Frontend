import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";

const Deposit=()=> {
    const {deposit, setDeposit, toast}= useContext(AppContext)
    const [depositAmount, setDepositAmount]= useState('')
    function handleChange(e) {
        setDepositAmount(e.target.value)
    }

    const handleSubmit= async(e)=> {
        e.preventDefault();
        try {
            setDeposit(false)
            const res= await axios.post('/api/user/deposit', {
                userId: deposit,
                amount: Number(depositAmount)
            });
            if (res.data.success) {
            toast.success('Fund Added!');
            console.log(deposit);
            setDepositAmount('');
            } else {
            toast.error(res.data.message || 'Something went wrong!');
            }
            } catch (error) {
                const msg = error.response?.data?.message || error.message || 'Something went wrong!';
                toast.error(msg);
            }
    }
    return (
        <div onClick={()=> setDeposit(false)} className="fixed top-0 bottom-0 left-0 right-0 z-999 flex items-center justify-center text-sm text-gray-600 bg-black/50">
        <form onSubmit={handleSubmit} onClick={(e)=> e.stopPropagation()} className="bg-white text-gray-500 max-w-[340px] w-full mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
            <h2 className="text-2xl font-bold mb-9 text-center text-gray-800">Deposit Fund</h2>
            <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded gap-1 pl-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path 
                        d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7H14.5a3.5 3.5 0 0 1 0 7H7" stroke="#6B7280" strokeWidth="1.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                    />
                </svg>
                <input className="w-full outline-none bg-transparent py-2.5" type="number" placeholder="Enter Deposit Amount" name="balance" onChange={handleChange} value={depositAmount} min={1} required />
            </div>

            <button className="w-full mb-3 bg-green-500 hover:bg-green-600 cursor-pointer transition-all active:scale-95 py-2.5 rounded text-white font-medium">Deposit</button>
        </form>
        </div>

    );
};
export default Deposit