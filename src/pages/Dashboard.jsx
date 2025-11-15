import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const {users, setUsers}= useContext(AppContext)
  useEffect(()=> {
    const fetchUsers= async()=> {
      try {
        const res= await axios.get('/api/user/get_users')
        if(res.data.success){
          setUsers(res.data.data)
        } else{
          toast.error(res.data.message || 'Failed to load users')
        }
      } catch (error) {
        console.error('Error:', error);
        toast.error('Something went wrong!');
      }
    }

    fetchUsers()
  }, [users])

return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Accounts Dashboard</h1>

      {users.length === 0 ? (
        <p className="text-center text-gray-500">No Accounts found. Add some!</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <div key={user._id} className="bg-white p-5 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-indigo-600 font-bold text-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h3 className="font-semibold text-lg text-gray-800">{user.name}</h3>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>$</span>
                <span className="font-medium text-green-600">{user.balance}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard