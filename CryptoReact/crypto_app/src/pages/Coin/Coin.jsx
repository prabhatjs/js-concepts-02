import React, { useContext, useEffect, useState } from 'react'
import './Coin.css'
import { data, useParams } from 'react-router-dom'
import { CoinContext } from '../../context/CoinContext'
import LineChart from '../../components/LineChart/LineChart'
function Coin() {
  const {currency}=useContext(CoinContext)
  const {coinID} =useParams()
  const [coindata,setcoindata]=useState();
  const [historicaldata,sethistoricaldata]=useState('')

  const fetchHistoricalData=async()=>{
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'x-cg-demo-api-key': '	CG-irENRxLaBwuNALgwEaxS9TJ5'
      }
    };
    
    fetch(`https://api.coingecko.com/api/v3/coins/${coinID}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`, options)
      .then(res => res.json())
      .then(res => sethistoricaldata(res))
      .catch(err => console.error(err));
  }

  const fetchCoinData=()=>{
    const options = {method: 'GET',  headers: {accept: 'application/json', 'x-cg-demo-api-key': 'CG-irENRxLaBwuNALgwEaxS9TJ5'}}

    fetch(`https://api.coingecko.com/api/v3/coins/${coinID}`, options)
    .then(res => res.json())
    .then(res => setcoindata(res))

    .catch(err => console.error(err));
    }
    console.log(coindata)

  useEffect(()=>{
    fetchCoinData();
    fetchHistoricalData();
  },[currency])
  if(coindata,historicaldata){
    return (
      <div className='coin'>
        {coindata ? (
          <div className='coin-name'>
            <img src={coindata.image?.large} alt={coindata.name} /> {/* Optional chaining */}
            <p><b>{coindata.name} ({coindata.symbol.toUpperCase()})</b></p>
          </div>
        ) : (
          <div className='spinner'>
            <div className='spin'></div>
          </div>
        )}
    
        <div className='coin-chart'>
          <LineChart historicaldata={historicaldata} />
        </div>
        <div className='coin-info'>
         <ul>
         <li>Crypto Market Rank</li>
          <li>{coindata.market_cap_rank}</li>
         </ul>
         <ul>
         <li>Current Price</li>
          <li>{currency.symbol}{coindata.market_data.current_price[currency.name].toLocaleString()}</li>
         </ul>
         <ul>
         <li> Market Cap</li>
          <li>{currency.symbol}{coindata.market_data.market_cap [currency.name].toLocaleString()}</li>
         </ul>
         <ul>
         <li> 24 Hour High</li>
          <li>{currency.symbol}{coindata.market_data.high_24h [currency.name].toLocaleString()}</li>
         </ul>
         <ul>
         <li> 24 Hour Low</li>
          <li>{currency.symbol}{coindata.market_data.low_24h [currency.name].toLocaleString()}</li>
         </ul>
        </div>
      </div>
    )
  }else{
      return (
        <div className='spinner'>
          <div className='spin'></div>
        </div>
    )
  }
}

export default Coin;
