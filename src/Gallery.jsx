import React from 'react'
import Card from './Card'
import images from './images.json'
import Footer from './Footer'

const Gallery = () => {
  return (
    <>

      <div className='header'>
        <h1 style={{ position: 'absolute', bottom: '10px', left: '30px', color: 'grey', fontSize: '50px' }}>Gallery</h1>
      </div>



      <div style={{ display: "flex", flexWrap: "wrap", gap:"30px",justifyContent:'center',marginTop:'50px'}}>
        <Card image={images.arr[0].image} />
        <Card image={images.arr[1].image} />
        <Card image={images.arr[2].image} />
        <Card image={images.arr[3].image} />
        <Card image={images.arr[4].image} /> 
        <Card image={images.arr[5].image} />
        <Card image={images.arr[6].image} />
        <Card image={images.arr[7].image} />
        <Card image={images.arr[8].image} />
        <Card image={images.arr[9].image} />
        <Card image={images.arr[10].image} />
        <Card image={images.arr[11].image} />
        <Card image={images.arr[12].image} />
       
      </div>
      <div style={{marginTop:'20px'}}>
      <Footer></Footer>
      </div>





    </>
  )
}

export default Gallery