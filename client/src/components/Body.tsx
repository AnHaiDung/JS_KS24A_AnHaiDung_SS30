import React, { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import { Button, Checkbox, Input, Modal, Spin } from 'antd'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import axios from 'axios';

export default function Body() {
    type TodoData={
        name:string;
        isDone:boolean;
        id:number;
    }
    const [todo,setTodo] = useState<TodoData[]>([]);
    const [open, setOpen] = useState(false); 
    const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [, setIsAllDone] = useState<boolean>(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [editTask, setEditTask] = useState<TodoData | null>(null);
    const [editedName, setEditedName] = useState<string>('');
    useEffect(()=>{
        const getAllWork = async()=>{
            try{
                setLoading(true);
                const res = await axios.get("http://localhost:3000/todo");
                setTodo(res.data);
            }catch(error){
                console.log("Loi thi lay cong viec",error);
                
            }finally {
            setLoading(false); 
            }
        }
        getAllWork();
    },[])

    const handleAddTask = async (taskName: string) => {
    try {
      const newTask = {
        name: taskName,
        isDone: false,
      };

      const res = await axios.post("http://localhost:3000/todo", newTask);
      setTodo([...todo, res.data]); 
    } catch (error) {
      console.error("Loi khi them cong viec", error);
    }
  };

    const handleDelete = async () => {
      if (selectedTaskId === null) return;

      try {
        setLoading(true);
        await axios.delete(`http://localhost:3000/todo/${selectedTaskId}`);
        setTodo(todo.filter((item) => item.id !== selectedTaskId));
        setOpen(false);  
      } catch (error) {
        console.error("Loi khi xoa cong viec", error);
      }finally {
        setLoading(false); 
      }
    };
    const showDeleteModal = (id: number) => {
      setSelectedTaskId(id);
      setOpen(true);  
    };
    const handleCancel = () => {
    setOpen(false);
  };
  const handleCheckboxChange = async (id: number, checked: boolean) => {
    const updatedTodo = todo.map((item) =>
      item.id === id ? { ...item, isDone: checked } : item
    );
    setTodo(updatedTodo);

    try {
      await axios.put(`http://localhost:3000/todo/${id}`, { ...todo.find((item) => item.id === id), isDone: checked });
    } catch (error) {
      console.error("Loi khi cap nhat cong viec", error);
    }

    const allDone = updatedTodo.every((item) => item.isDone);
    setIsAllDone(allDone);
    if (allDone) {
      alert("Hoàn thành công việc");
    }
  };
  const showEditModal = (id: number) => {
    const task = todo.find((item) => item.id === id);
    if (task) {
      setEditTask(task);
      setEditedName(task.name);
      setSelectedTaskId(id);
      setOpenEdit(true);
    }
  };
  const handleSaveEdit = async () => {
    if (selectedTaskId === null || !editTask) return;
    try {
      setLoading(true);
      const updatedTask = {
        ...editTask,
        name: editedName,
        isDone: editTask.isDone,
      };
      await axios.put(`http://localhost:3000/todo/${selectedTaskId}`, updatedTask);
      setTodo(todo.map((item) => (item.id === selectedTaskId ? updatedTask : item)));
      setOpenEdit(false);
    } catch (error) {
      console.error("Loi khi cap nhat cong viec", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setOpenEdit(false);
  };
  return (
    <div style={{backgroundColor:"white", padding:"10px",display:"flex",flexDirection:"column",gap:"15px"}}>
        <h3 style={{color:"black"}}>Quan li cong viec</h3>
        <Header addTask={handleAddTask} todos={todo}></Header>
        <div style={{display:"flex",gap:"10px",backgroundColor:"white",padding:"10px",boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px"}}>
            <Button type="primary" style={{width:"100%"}}>Tat ca</Button>
            <Button type="primary" style={{width:"100%"}}>Hoan Thanh</Button>
            <Button type="primary" style={{width:"100%"}}>Dang thuc hien</Button>
        </div>
        {loading ? (
        <Spin size="large" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "400px" }} />
      ) :(
        <div style={{display:"flex",justifyContent:"space-between",flexDirection:"column",padding:"10px",backgroundColor:"white",boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px", maxHeight: "400px",overflowY: "auto"}}>
            {todo.map((item,index)=>(
              <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "10px", backgroundColor: "white", boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",width:"90%",margin:"10px"}}>
                  <div style={{ display: "flex", gap: "10px", }}>
                    <Checkbox onChange={(e) => handleCheckboxChange(item.id, e.target.checked)} checked={item.isDone} />
                    <p style={{ textDecoration: item.isDone ? 'line-through' : 'none', color: "black" }}>{item.name}</p>
                  </div>
                  <div style={{ marginTop: "15px" }}>
                    <EditOutlined style={{ color: "#ffcb40", marginRight: "10px", cursor: "pointer"  }} onClick={() => showEditModal(item.id)}/>
                    <DeleteOutlined style={{ color: "#e35a6a", cursor: "pointer" }} onClick={() => showDeleteModal(item.id)} />
                  </div>
              </div>
            ))}
        </div>
      )}  
        <Footer></Footer>
        <Modal title="Xác nhận" open={open} onOk={handleDelete} onCancel={handleCancel} okText="Xóa" cancelText="Hủy" > <p>Ban co chan chan muon xoa</p> </Modal>
        <Modal title="Chỉnh sửa công việc" open={openEdit} onOk={handleSaveEdit} onCancel={handleCancelEdit} okText="Lưu" cancelText="Hủy">
        <Input
          value={editedName}
          onChange={(e) => setEditedName(e.target.value)}
          placeholder="Nhập tên công việc"
          style={{ marginBottom: "10px" }}
        />
      </Modal>
    </div>
  )
}
