import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className='w-screen h-screen bg-[#f6f7f8] flex justify-center items-center'>
      <div className='bg-white w-[700px] h-[400px] rounded-2xl shadow-2xl flex flex-col justify-center items-center gap-5'>
        <div className='text-5xl'>😤</div>
        <h2 className='font-medium text-2xl'>Trang bạn tìm không tồn tại</h2>
        <p className='text-sm font-sans text-gray-500'>Có thể đường dẫn bạn nhập sai hoặc trang đã được di chuyển</p>
        <div className=' flex gap-5'>
          <button onClick={() => navigate('/')} className='bg-[#4b3af0] text-white px-2 rounded cursor-pointer'>Quay về trang chủ</button>
          <button onClick={() => navigate(-1)} className='border border-gray-400 px-2 rounded cursor-pointer'>Quay lại</button>
        </div>
        <p className='text-sm font-sans text-gray-500'>Nếu vấn đề tiếp tục, kiểm tra URL hoặc liên hệ với quản trị viên</p>
      </div>
    </div>
  )
}