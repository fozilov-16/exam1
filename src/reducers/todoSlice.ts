import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [
    { id: 1, name: "Ronaldo", status: true },
    { id: 2, name: "Messi", status: true },
    { id: 3, name: "Haaland", status: false },
  ],
  value: 0
}

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    deleteUser: (state, action) => {
        state.data = state.data.filter((e) => e.id != action.payload)
    },
    addUser: (state, action) => {
        state.data.push(action.payload)
    },

    editUser: (state, action) => {
        state.data = state.data.map((e) => {
          return(
            e.id === action.payload.id ? 
            { ...e, name: action.payload.name} : e
          )
        })
    },

    // toggleStatus: (state, action) => {
    //   state.data = state.data.map((e) => {
    //     return(
    //       { ...e, status: !status }
    //     )
    //   })
    // }

  },
})

export const { deleteUser, addUser, editUser, toggleStatus } = todoSlice.actions
export default todoSlice.reducer