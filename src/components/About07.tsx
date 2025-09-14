import React from 'react'
import { Link } from 'react-router-dom'

export default function About07() {
    return (
        <div>
            <h2 className='font-medium text-2xl text-center'>About</h2>
            <p className='my-3'>Trang giới thiệu mẫu</p>
            <Link to={'/'} className='text-blue-700 font-medium'>Quay về trang chủ</Link>
        </div>
    )
}