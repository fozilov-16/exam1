import { useData } from '../zustand/todoZustand'
import { Button, Checkbox, Input, Modal } from 'antd'
import { useFormik } from 'formik'
import { useState } from 'react'

const Zustand = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data  = useData((state) => state.data)
  const deleteUser  = useData((state) => state.deleteUser)
  const addUser  = useData((state) => state.addUser)
  const editUser  = useData((state) => state.editUser)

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
          editUser({ id: values.id, name: values.name})
          resetForm();
        }
        else {
          addUser({ id : Date.now(), ...values});
        resetForm()
        }
      }
  })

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

      {data.map((e) => {
           return(
            <div style={{padding: '10px'}}>
                <h1>{e.name}</h1>
                <div style={{display: 'flex', gap: '10px'}}>
                  <Checkbox checked = {e.status}/>
                  <Button danger onClick={() => deleteUser(e.id)}>Delete</Button>
                  <Button type='primary' onClick={() => openEditModal(e)}>Edit</Button>
                </div>
            </div>
           )
        })}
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

export default Zustand