import React, { useContext } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import  arrow_icon from '../../assets/arrow_icon.png'
import { CoinContext } from '../../context/CoinContext'
import { Link } from 'react-router-dom'
function Navbar() {

  const {setcurrency}=useContext(CoinContext);

  const currencyHandler=(e)=>{
    switch(e.target.value){
      case 'USD':{
        setcurrency({name:"usd" ,symbol:'$'})
        break;
      }
      case 'INR':{
        setcurrency({name:'inr',symbol:'₹'});
        break
      }
      case 'EUR':{
        setcurrency({name:'eur',symbol:'Є'})
        break
      }
      default:{
        setcurrency({name:'inr',symbol:'₹'})
        break
      }
    }
  }
  
  return (
    <div className='navbar'>
      <Link to={'/'}>
      <img src={logo} alt='img' className='logo'></img>
      </Link>
        <ul className='nav_item'>
        <Link to={'/'}>
            <li>Home</li>
            </Link>
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>
        <div className='nav-right'>
            <select name="" id="" onChange={currencyHandler}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="INR">INR</option>
            </select>
            <button>Sign Up <img src={arrow_icon}></img></button>
        </div>
    </div>
  )
}

export default Navbar
