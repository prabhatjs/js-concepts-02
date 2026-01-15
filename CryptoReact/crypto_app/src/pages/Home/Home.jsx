import React, { useEffect, useState, useContext } from 'react';
import './home.css';
import { CoinContext } from '../../context/CoinContext';
import { Link } from 'react-router-dom';
function Home() {
    // Get allcoin and currency from CoinContext
    const { allcoin, currency } = useContext(CoinContext);
    
    // Initialize displaycoin with an empty array as default
    const [displaycoin, setDisplayCoin] = useState([]);

    //search state 
    const [input,setinput]=useState('');

    const inputhandler=(e)=>{
        setinput(e.target.value);
        if(e.target.value===""){
            setDisplayCoin(allcoin);
        }
    }
    const searchhandler=async(e)=>{
        e.preventDefault();
       const coins= await allcoin.filter((item)=>{
           return  item.name.toLowerCase().includes(input.toLocaleLowerCase())
        })
        setDisplayCoin(coins);
    }
    console.log(allcoin);
    useEffect(() => {
        // Update displaycoin when allcoin changes
        if (allcoin && Array.isArray(allcoin)) {
            setDisplayCoin(allcoin);
        }
    }, [allcoin]); // Depend on allcoin to re-run when it changes

    // Optional: Check if allcoin is empty, you could show a loading spinner or message
    if (!allcoin || allcoin.length === 0) {
        return <div>Loading coins...</div>;
    }

    return (
        <div className="home">
            <div className="hero">
                <h1>Largest <br/> Crypto Marketplace</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, magni?</p>
                <form onSubmit={searchhandler}>
                    <input type="text" placeholder="Search Crypto" onChange={inputhandler} required value={input} list='coinlist'/>
                        <datalist id='coinlist'>
                            {allcoin.map((item,index)=>(<option key={index} value={item.name}/>))}
                        </datalist>

                    <button type="submit">Search</button>
                </form>
            </div>

            <div className="crypt-table">
                <div className="table-layout">
                    <p>#</p>
                    <p>Coins</p>
                    <p>Price</p>
                    <p style={{ textAlign: "center" }}>24H Change</p>
                    <p className="market-cap">Market Cap</p>
                </div>

                {
                    // Safely call .slice() only if displaycoin is defined and has at least some data
                    displaycoin && displaycoin.slice(0, 10).map((item, index) => (
                        <Link to={`/coin/${item.id}`} className="table-layout" key={index}>
                            <p>{item.market_cap_rank}</p>
                           <div >
                            <img src={item.image} alt='imagelogo'/>
                            <p>{item.name+' - '+item.symbol}</p>
                           </div>
                            <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
                            <p className={item.price_change_percentage_24h>0?"green":"red"}>{Math.floor(item.price_change_percentage_24h*100)/100}</p>
                            <p className='market-cap'>{currency.symbol}{item.market_cap.toLocaleString()}</p>
                        </Link>
                    ))
                }
            </div>
        </div>
    );
}

export default Home;
