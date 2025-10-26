import React, { useState } from 'react'

export default function About() {

    const [light,setlight]=useState({

        backgroundColor:'white',
        color:'black'
    })

    const [btnlight,btndark]=useState("Dark Mode");
    const light_dark= ()=>{

        if(light.backgroundColor==='white')
        {
           setlight({

                backgroundColor:'black',
                color:'white'
           })

           btndark("Light Mode");
        }
        else
        {
            setlight({

                backgroundColor:'white',
                color:'black'
           })

           btndark("Dark Mode");
        }
    }

    return (
        <>       
            <div className='container py-5 px-5 my-5 mx-5' style={light}>
            <h1>About us</h1>
                <dl className="row">
                    <dt className="col-sm-3">Description lists</dt>
                    <dd className="col-sm-9">A description list is perfect for defining terms.</dd>

                    <dt className="col-sm-3">Term</dt>
                    <dd className="col-sm-9">
                        <p>Definition for the term.</p>
                        <p>And some more placeholder definition text.</p>
                    </dd>

                    <dt className="col-sm-3">Another term</dt>
                    <dd className="col-sm-9">This definition is short, so no extra paragraphs or anything.</dd>

                    <dt className="col-sm-3 text-truncate">Truncated term is truncated</dt>
                    <dd className="col-sm-9">This can be useful when space is tight. Adds an ellipsis at the end.</dd>

                    <dt className="col-sm-3">Nesting</dt>
                    <dd className="col-sm-9">
                        <dl className="row">
                            <dd className="col-sm-8">I heard you like definition lists. Let me put a definition list inside your definition list.</dd>
                        </dl>
                    </dd>
                </dl>
            </div>
            <button className="btn btn-primary mx-5" onClick={light_dark}>{btnlight}</button>
        </>
    )
}
