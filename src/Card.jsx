import React from 'react'

const Card = (props) => {
  return (
    <>
      <div style={{ height: '250px', width: '350px'}}>

        <img src={props.image} alt="" style={{ height: "100%",width:'100%', objectFit: "cover",borderRadius:'10px' }} />

      </div>

    </>
  )
}

export default Card