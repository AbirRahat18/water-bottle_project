import React, {} from 'react';
import "./single.css"
const Single = ({sin , HandleEvent}) => {
    // console.log(sin)
    return (
      <div>
        
           
        <div className='cart img  cat'>
            <img src={sin.img} alt=""  />
            <p> <span className='cate'>category:</span> {sin.category}</p>
            <h3><span className='cate'>name:</span> {sin.name}</h3>
            <h2><span className='cate'>Price:</span> {sin.price}$</h2>
            <button onClick={()=>{HandleEvent(sin)}}>Buy Now</button>
        </div>
      </div>
        
    );
};

export default Single;