import { Input, Button } from 'antd'
import React from 'react'
import { SearchOutlined } from '@ant-design/icons';
import { useSearchParams } from 'react-router-dom';
import ProductList04 from './ProductList04';

export default function Ex04() {
    const [searchParams, setSearchParams] = useSearchParams()
    const searchQuery = searchParams.get('search') || ''
    const [keyword, setKeyword] = React.useState(searchQuery)
    const handleSearch = () => {
        if(keyword.trim() !== '') setSearchParams({search: keyword})
        else setSearchParams({})
    }
    return (
        <div>
            <div className='flex max-w-[600px] gap-3'>
                <Input type='text' value={keyword} onChange={event => setKeyword(event.target.value)} placeholder='Nhập sản phẩm tìm kiếm'></Input>
                <Button onClick={handleSearch} type="primary" icon={<SearchOutlined />}>Search</Button>
            </div>
            <ProductList04/>
        </div>
    )
}