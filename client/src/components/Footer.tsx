import { Button } from 'antd'
import React from 'react'

export default function Footer() {
  return (
    <div style={{display:"flex", gap:"15px", paddingTop:"10px"}}>
        <Button type="primary" danger>Xoa cong viec hoan thanh</Button>
        <Button type="primary" danger>Xoa tat ca cong viec</Button>
    </div>
  )
}
