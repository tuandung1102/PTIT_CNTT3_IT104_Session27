import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home07() {
    const navigate = useNavigate()
    return (
        <div className='max-w-[500px]'>
            <h1 className='font-medium text-3xl text-center'>Trang chủ</h1>
            <p className='my-2'>Đây là trang chủ. Thử gõ một đường dẫn không tồn tại (ví dụ /abcxyz) vào thanh địa chỉ để xem trang 404</p>
            <button onClick={() => navigate('/about')} className='bg-[#4b3af0] text-white rounded p-2 cursor-pointer'>About</button>
        </div>
    )
}