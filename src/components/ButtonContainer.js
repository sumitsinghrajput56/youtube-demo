import React from 'react'

const ButtonContainer = ({buttonValue}) => {
  return (
    <div>
        <button className='px-2 py-2 bg-gray-500 text-white m-3 rounded-lg'>{buttonValue}</button>
    </div>
  )
}

export default ButtonContainer