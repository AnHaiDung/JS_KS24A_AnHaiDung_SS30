import { Button, Input } from 'antd'
import React, { useState } from 'react'

type TodoData={
        name:string;
        isDone:boolean;
        id:number;
};

export default function Header({ addTask }: { addTask: (taskName: string) => void; todos: TodoData[] }) {
  const [taskName, setTaskName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const handleAddTask = () => {
    if (!taskName.trim()) {
      setError('Ten cong viec khong duoc de trong');
      return;
    }
    addTask(taskName); 
    setTaskName('');
    setError('');
  };
  return (
    <div style={{backgroundColor:"white",padding:"10px",boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px"}}>
        <div>
            <Input placeholder="Nhap ten cong viec" style={{marginBottom:"10px"}} value={taskName} onChange={(e) => {setTaskName(e.target.value);setError(''); }} />
            {error && <p style={{ color: 'red', marginBottom: '10px', marginTop: '-5px' }}>{error}</p>}
            <Button type="primary" style={{width:"100%"}} onClick={handleAddTask}>Them cong viec</Button>
        </div>
    </div>
  )
}
