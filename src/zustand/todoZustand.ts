import { create } from 'zustand'

export const useData = create((set, get) => ({
  data: [
    { id: 1, name: "Zustand", status: true },
    { id: 2, name: "Redux", status: false },
    { id: 3, name: "Jotai", status: true },
  ],

  deleteUser: (id) => set((state) => (
    { data: state.data.filter((e) => e.id != id)}
  )),

  addUser: (newUser) =>  
    get().data.push(newUser),

    editUser: (newEdit) =>
    set((state) => ({
      data: state.data.map((e) =>
        e.id === newEdit.id ? { ...e, name: newEdit.name } : e
      ),
    })),

}))