import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'

const ManageAcc = () => {
  const {users, setUsers, toast, filteredAcc, setFilteredAcc, searchQuery, setDeposit, setWithdraw} = useContext(AppContext);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/user/get_users');
      if (res.data.success) {
        setUsers(res.data.data);
      } else {
        toast.error(res.data.message || 'Failed to load users');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong!');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [users]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setFilteredAcc(
        users.filter((el) =>
          el.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredAcc(users);
    }
  }, [searchQuery, users]);


  const handleDelete= async(userID)=> {
    try {
      const res = await axios.post('/api/user/delete', {userID});
      if (res.data.success) {
        toast.success('User Deleted!')
      } else {
        toast.error(res.data.message || 'Action Failed!');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong!');
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Manage Accounts
      </h1>

      {filteredAcc.length === 0 ? (
        <p className="text-center text-gray-500">No accounts found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Account ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Balance
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAcc.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-gray-600">
                    {user._id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">
                    ${user.balance}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <div className="flex justify-center gap-2">
                      <button className="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs rounded transition active:scale-95 cursor-pointer" onClick={()=> setDeposit(user._id)}>
                        Deposit
                      </button>
                      <button className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs rounded transition active:scale-95 cursor-pointer" onClick={()=> setWithdraw(user._id)}>
                        Withdraw
                      </button>
                      <button className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition active:scale-95 cursor-pointer" onClick={()=> handleDelete(user._id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageAcc;
