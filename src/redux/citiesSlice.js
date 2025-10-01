import { createSlice } from '@reduxjs/toolkit';

export const citiesSlice = createSlice({
    name: 'cities',
    initialState: {
        value: [
            {
                id: 0,
                name: "Tokyo",
                imgURL: "https://plus.unsplash.com/premium_photo-1661914240950-b0124f20a5c1?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9reW98ZW58MHx8MHx8fDA%3D",
                isVisited: true,
                description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
            },
            {
                id: 1,
                name: "New York",
                imgURL: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TmV3JTIwWW9ya3xlbnwwfHwwfHx8MA%3D%3D",
                isVisited: false,
                description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
            },
            {
                id: 2,
                name: "Rome",
                imgURL: "https://images.unsplash.com/photo-1526161202719-67a7615a3979?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHJvbWV8ZW58MHx8MHx8fDA%3D",
                isVisited: true,
                description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
            },
            {
                id: 3,
                name: "Paris",
                imgURL: "https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                isVisited: false,
                description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
            }
        ],
    },
    reducers: {
        add: (state, action) => {
            state.value.push(action.payload);
        },
    },
})

export const { add } = citiesSlice.actions;
export const citiesReducer = citiesSlice.reducer;