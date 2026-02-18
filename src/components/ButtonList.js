import React from 'react'
import ButtonContainer from './ButtonContainer'

const ButtonList = () => {

  const topButton = ['music','sports','movie','comedy','short movie'];

  return (
    <div className='flex'>
      {
        topButton.map((buttonValue, index) => <ButtonContainer key={index} buttonValue={buttonValue} /> )
      }
      
    </div>
  )
}

export default ButtonList