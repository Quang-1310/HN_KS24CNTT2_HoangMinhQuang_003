import { Button, Flex } from 'antd';
import Table from 'antd/es/table';
import Tag from 'antd/es/tag';
import React from 'react'

const { Column } = Table;

type Product = {
    id: number;
    name: string;
    price: string;
    status: boolean;
}

type PropType = {
    products: Product[];
    deleteProduct: (id: number) => void;
    toggleStatus: (id: number) => void;
}

export default function ListProduct({products, deleteProduct, toggleStatus}: PropType) {
  return (
    <>
    <div style={{boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px", padding:"20px 0"}}>
    <p style={{textAlign:"center", fontSize:"30px", marginBottom:"20px"}}>📜Danh sách sản phẩm</p>
    <Table<Product> dataSource={products} rowKey="id">
      <Column title="Tên sản phẩm" dataIndex="name" key="name" align='center'
      render={(name: string, record: Product) => (
        <span style={{textDecoration: record.status ? "none" : "line-through"}}>
            {name}
        </span>
      )}/>
      <Column title="Giá" dataIndex="price" key="price" align='center'/>
    <Column
      title="Trạng thái"
      dataIndex="status"
      key="status"
      align='center'
      render={(status: boolean) => (
        <Tag color={status ? "green" : "volcano"}>
           {status ? "Có sẵn" : "Hết hàng"}
        </Tag>
      )}/>
   
    <Column
      title="Hành động"
      dataIndex="action"
      key="action"
      align='center'
      render={(_: unknown, record: Product) => (
        <Flex justify='center' gap={8}>
            <Button type='default' style={{color:"blue", borderColor:"blue"}} onClick={() => toggleStatus && toggleStatus(record.id)}>
                Đánh dấu
            </Button>
            <Button danger onClick={() => deleteProduct && deleteProduct(record.id)}>
                Xoá
            </Button>
        </Flex>
      )}
    />
    </Table>
    </div>

    </>


  )
}
