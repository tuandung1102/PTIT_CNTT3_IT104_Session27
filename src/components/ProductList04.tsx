import { useSearchParams } from 'react-router-dom'
import { products } from './ProductData'

export default function ProductList04() {
    const [searchParams] = useSearchParams()
    const searchQuery = searchParams.get('search')?.toLowerCase() || ''
    const filteredProduct = products.filter(product => product.name.toLowerCase().includes(searchQuery))
    console.log(searchQuery)
    console.log(filteredProduct)    
    return (
        <div>
            <h2 className='font-medium text-2xl m-3'>Kết quả tìm kiếm</h2>
            {filteredProduct.length > 0 ? (
                <div>
                    {filteredProduct.map(product => (
                        <div className='border border-gray-500 p-4 rounded m-4' key={product.id}>
                            <h2 className='font-medium'>{product.name}</h2>
                            <p>Giá: {product.price.toLocaleString('vn')} VNĐ</p>
                            <p>Mô tả: {product.description}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div>
                    {products.map(product => (
                        <div className='border border-gray-500 p-4 rounded m-4' key={product.id}>
                            <h2 className='font-medium'>{product.name}</h2>
                            <p>Giá: {product.price.toLocaleString('vn')} VNĐ</p>
                            <p>Mô tả: {product.description}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}