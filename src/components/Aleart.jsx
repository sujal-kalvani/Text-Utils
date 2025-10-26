import React from 'react'

function Aleart(props) {
    return (
        <div className='Aleart-box'>
         {props.aleart && (<div className={`alert ${props.aleart.type} alert-dismissible fade show`} role="alert">
                <strong>{props.aleart.msg}</strong> 
            </div>
         )}
        </div>
    )
}

export default Aleart