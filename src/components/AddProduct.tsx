import React, { useState } from 'react'

type Product = { 
    id: number;
    name: string;
    price: string;
    status: boolean;
}

type PropType = {
    addProduct: (newProduct: Product) => void;
}

export default function AddProduct({addProduct}: PropType) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [status, setStatus] = useState(false);

    const handleClick = () => {
        if(!name.trim()){
            alert("Tên sản phẩm không được để trống")
            return 
        }
        if(Number(price) <= 0){
            alert("Giá sản phẩm phải lớn hơn 0");
            return
        }

        const newProduct = {
            id: Date.now(),
            name: name,
            price: price,
            status: status,
        }

        addProduct(newProduct);

        setName("");
        setPrice("");
        setStatus(false);
    }
  return (
    <div style={{boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px", display:"flex", flexDirection:"column", gap:"20px", alignItems:"center", padding:"20px 0"}}>
        <p style={{fontSize:"30px"}}>➕ Thêm mới sản phẩm</p>
        <div style={{display:"flex", gap:"10px"}}>
            <input type="text" placeholder='Tên sản phẩm' style={{padding:"8px 10px", width:"300px", border:"1px solid gray", borderRadius:"8px"}} value={name} onChange={(e) => setName(e.target.value)}/>
            <input type="text" placeholder='Giá (đ)' style={{padding:"8px 10px", width:"200px", border:"1px solid gray", borderRadius:"8px"}} value={price} onChange={(e) => setPrice(e.target.value)}/> 
            <div style={{display:"flex", justifyContent:"center", alignItems:"center", border:"1px solid gray", padding:"8px 10px", borderRadius:"8px", gap:"8px"}}>
                <input type="checkbox" style={{cursor:"pointer"}} checked={status} onChange={(e) => setStatus(e.target.checked)}/>
                <label htmlFor="">Còn hàng</label>
            </div>           
            <button style={{padding:"10px 20px", border:"1px solid gray", borderRadius:"8px", cursor:"pointer", color:"white", backgroundColor:"#3e78ff"}} onClick={handleClick}>Thêm</button>
        </div>

    </div>
  )
}
