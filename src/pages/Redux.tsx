import { useSelector, useDispatch } from 'react-redux'
import { deleteUser, addUser, editUser, toggleStatus } from '../reducers/todoSlice'
import { Button, Checkbox, Input, Modal,  Card, Space  } from 'antd'
import { Field, useFormik } from 'formik'
import { useState } from 'react'
import * as Yup from 'yup'
import '../App.css'

const Redux = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openEditModal = (e) => {
    setValues({ name: e.name, id: e.id });
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  
  const { handleSubmit, handleChange, resetForm, values, setValues } = useFormik({
      initialValues : {
          name: ""
        },
        onSubmit: (values) => {
           if (values.id){
            dispatch( editUser({ id: values.id, name: values.name}))
            resetForm();
           }
           else{
            dispatch( addUser({ id: Date.now(), ...values}))
            resetForm();
           }
        }
    })

    const { data } = useSelector((state) => state.todo)
    const dispatch = useDispatch()


  return (
    <div style={{padding: '10px'}}>
        <form style={{ display: 'flex', gap: '10px'}} onSubmit={handleSubmit}>
            <Input
            name='name'
            value={values.name}
            onChange={handleChange}
            placeholder='Enter Name'
            style={{ width: '200px'}}
            />
            <Button type='primary' htmlType='submit'>Submit</Button>
        </form>
        
        <div className='flex'>

        {data.map((e) => {
           return(
            <div className='div'>
              <Space vertical size={16}>
                <Card title="Card" extra={<a href="#">More</a>} style={{ width: 300 }}>
                <h1>{e.name}</h1>
               <div style={{display: 'flex', gap: '10px'}}>
                  <Checkbox checked = {e.status} onChange={handleChange} onClick={() => toggleStatus(e.id)}/>
                  <Button danger onClick={() => dispatch(deleteUser(e.id))}>Delete</Button>
                  <Button type='primary'  onClick={() => openEditModal(e)}>Edit</Button>
                </div>
                </Card>
                </Space>
            </div>
           )
        })}
        </div>
        
        <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={() => {
          handleSubmit();
          setIsModalOpen(false);
        }}
        onCancel={handleCancel}
      >
        <Input
        type="text"
        name='name'
        placeholder='Name'
        value={values.name}
        onChange={handleChange}
        />
      </Modal>
    </div>
  )
}

export default Redux