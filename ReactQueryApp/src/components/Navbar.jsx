import React from 'react'
import {Link} from 'react-router'
function Navbar() {
    return(<div>
       <div>
        <Link to={'/'}>Home</Link>
        <Link to={'/Products'}>Products</Link>
      </div>
    </div>)
}

export default Navbar
