import React, { useState } from 'react'
import api from '../api/api'

const Register = () => {
    const [formData, setFormdata] = useState({
        name: '',
        email: '',
        password: '',
        re_password: ''
    })

    const [message, setMessage] = useState({
        color: '',
        text: ''
    })

    const enterdata = (e) => {
        setFormdata({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const submitData = async (e) => {
        e.preventDefault()

        if (formData.password !== formData.re_password) {
            return setMessage({
                color: "red-600",
                text: "Both passwords are different"
            })
        }

        try {
            const response = await api.post("/auth/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password
            })

            if (response.data.success) {
                setMessage({
                    color: "green-600",
                    text: response.data.message
                })
            } else {
                setMessage({
                    color: "red-600",
                    text: response.data.message
                })
            }

        } catch (error) {
            setMessage({
                color: "text-red-600",
                text: error.response?.data?.message || "Something went wrong"
            })
        }
    }

    return (
        <div>
            <form onSubmit={submitData}>

                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    onChange={enterdata}
                />

                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    onChange={enterdata}
                />

                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    onChange={enterdata}
                />

                <label htmlFor="re_password">Re-enter password:</label>
                <input
                    type="password"
                    name="re_password"
                    id="re_password"
                    onChange={enterdata}
                />

                <button type="submit">Submit</button>

                {message.text && (
                    <p className={message.color}>
                        {message.text}
                    </p>
                )}

            </form>
        </div>
    )
}

export default Register
