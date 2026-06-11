import React, { useEffect, useState } from 'react'

const Api = () => {

    const [user, setUser] = useState([])
    useEffect(() => {

        let userdata = async () => {
            let respdata = await fetch("https://jsonplaceholder.typicode.com/users")
            let ans = await respdata.json()
            setUser(ans)
        }
        userdata()

    }, [])


    return (
        <>

            <h1>User Data API</h1>
            <div className="container">{
                user.map((ele) => (
                    <div key={ele.id}>
                        <p>Name:{ele.name}</p>
                        <p>E-mail:{ele.email}</p>
                    </div>
                ))
            }





            </div>
        </>
    )
}

export default Api