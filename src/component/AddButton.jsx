import React from 'react'

const AddButton = ({onClick}) => {
  return (
    <div>
      <button    className="flex items-center gap-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={onClick} 
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
            Skapa Ny uppgift
      </button>
    </div>
  )
}

export default AddButton