import {Routes, Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import AddAcc from './components/AddAcc'
import { Toaster } from 'react-hot-toast'
import ManageAcc from './pages/ManageAcc'
import Deposit from './components/Deposit'
import Withdraw from './components/Withdraw'

const App = () => {
  const {showUserForm, deposit, withdraw }= useContext(AppContext)
  return (
    <div className=''>
      <Toaster/>
      {showUserForm? <AddAcc/>: null}
      {deposit? <Deposit/>: null}
      {withdraw? <Withdraw/>: null}
      <Navbar/>
      <Routes>
        <Route path='/' element={<Dashboard/>}></Route>
        <Route path='/manage' element={<ManageAcc/>}></Route>
      </Routes>
    </div>
  )
}

export default App