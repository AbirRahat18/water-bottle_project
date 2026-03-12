import React, { use, useState } from 'react';
import Single from '../Single/single';
import "./plural.css"




const Plural = ({WaterBottlePromise}) => {
const [Click , SetClick]=useState([])
const HandleEvent=(sin)=>{

    // console.log("yes we are here" , sin)
    const NewClick = [...Click , sin]
    SetClick(NewClick)
}

   const WaterResult=  use(WaterBottlePromise)
   
    return (
      <div>
         <h2>Water Bottle Product</h2>
         <p>count:{Click.length}</p>
         <p>Bottles:{WaterResult.length}</p>
        <div className='blus'>
            {
                WaterResult.map((sin , index) => <Single key={index} sin={sin} HandleEvent={HandleEvent}></Single>)
            }
        </div>
        </div>
    );
};

export default Plural;