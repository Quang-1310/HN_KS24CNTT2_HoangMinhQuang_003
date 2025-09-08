import React, { useEffect, useState } from 'react'
import AddProduct from './AddProduct'
import ListProduct from './ListProduct'

type Product = {
    id: number;
    name: string;
    price: string;
    status: boolean;
}

export default function ProductManage() {
    const [products, setProducts] = useState<Product[]>([]);
    useEffect(() => {
        const dataLocal = JSON.parse(localStorage.getItem("products") || "[]");
        setProducts(dataLocal)
    }, []);

    const addProduct = (newProduct: Product) => {
        const product = [...products, newProduct];
        setProducts(product);
        localStorage.setItem("products", JSON.stringify(product))
    }

    const deleteProduct = (id: number) => {
        const filter = products.filter((product) => product.id != id);
        setProducts(filter);
        localStorage.setItem("product", JSON.stringify(filter));
    }

    const toggleStatus = (id: number) => {
        const toggle = products.map((product) => product.id === id ? {...product, status: !product.status} : product)
        setProducts(toggle);
        localStorage.setItem("products", JSON.stringify(toggle))
    }

  return (
    <div style={{display:"flex", flexDirection:"column", gap:"20px"}}>
        <div style={{display:"flex", flexDirection:"column", gap:"10px", backgroundColor:"#3e78ff", alignItems:"center", padding:"20px 0"}}>
            <p style={{fontSize:"50px"}}>📦</p>
            <p style={{color:"white", fontSize:"30px"}}>Quản lý sản phẩm</p>
        </div>

        <AddProduct addProduct = {addProduct}/>
        <ListProduct products={products} deleteProduct={deleteProduct} toggleStatus={toggleStatus}/>
    </div>
  )
}
