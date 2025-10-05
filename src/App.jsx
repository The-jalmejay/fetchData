import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const[data,setdata]=useState([]);
  const [search,setSearch]=useState('');
  
  
  const  handleFetch=async()=>{
    const data=await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false');
    const jsondata=await data.json();
    setdata(jsondata);                         
  }
  useEffect(()=>{
    handleFetch();
  },[])

  const handleEnterKeyPress=(e)=>{
    let search=e.target.value;
    setSearch(search);
    if(search.trim() === ''){
        handleFetch();
        return;
      }
      
      const filtered=data.filter((coin)=>coin.name.toLowerCase().includes(search.toLowerCase())||coin.symbol.toLowerCase().includes(search.toLowerCase()));
      setdata(filtered);
  }
  const handleSort=(type)=>{
    const sortedData = [...data].sort((a, b) => b[type] - a[type]);
    setdata(sortedData);
  }
  return (
    <div className='container'>
        <div className='header'> 
          <input className='header-input' value={search} onChange={handleEnterKeyPress} type="text" placeholder='Search By Name or Symbol' /> 
          <button className='header-btn'  onClick={()=>handleSort("market_cap_change_24h")}>Sort By Mkt Cap</button>
          <button className='header-btn' onClick={()=>handleSort("price_change_percentage_24h")} >Sort By Percentage</button>
        </div>
        <div className='table'>
          {data.map((e,index)=>{
            return(
              <div className='table-row' key={index}>
                <img className='table-row-img' src={e.image}/>
                <p className='table-row-name'>{e.name}</p>
                <p className='table-row-name'>{e.symbol}</p>
                <p className='table-row-current-price'>${e.current_price.toLocaleString()}</p>
                <p className='table-row-current-price'>${e.market_cap_change_24h.toLocaleString()}</p>
                <p className={`table-row-change-percentage-24h ${e.price_change_percentage_24h>0?"green" :"red"}`}>{e.price_change_percentage_24h}</p>
                <p className='table-row-market-cap'>Mkt Cap: ${e.market_cap.toLocaleString()}</p>
              </div>
            )
          })}
        </div>
    </div>
  )
}

export default App
