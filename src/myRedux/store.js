import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'

export const store = configureStore({
  reducer:{
  //registering the reducer
   counter: counterReducer},
})

