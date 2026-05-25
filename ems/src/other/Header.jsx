import React from 'react'

const Header = ({ userName, changeUser }) => {

    const logOutUser = () => {
        localStorage.removeItem('loggedInUser')
        changeUser(null)
    }

    return (
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl font-medium'>
                Hello <br />
                <span className='text-3xl font-semibold'>
                    {userName || "User"} 👋
                </span>
            </h1>

            <button
                onClick={logOutUser}
                className='bg-red-600 text-white px-5 py-2 rounded-sm'
            >
                Log Out
            </button>
        </div>
    )
}

export default Header