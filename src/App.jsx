import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ReusableCard from './card'
function App() {
const employees = [
  {
    id: 1,
    name: "Ali Ahmed",
    designation: "Frontend Developer",
    department: "Development",
    email: "ali@gmail.com",
    phone: "+92 300 1234567",
    salary: 85000,
    status: "Active",
    location: "Lahore",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    name: "Sara Khan",
    designation: "UI/UX Designer",
    department: "Design",
    email: "sara@gmail.com",
    phone: "+92 301 2345678",
    salary: 75000,
    status: "Active",
    location: "Karachi",
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: 3,
    name: "Usman Malik",
    designation: "Backend Developer",
    department: "Development",
    email: "usman@gmail.com",
    phone: "+92 302 3456789",
    salary: 95000,
    status: "Inactive",
    location: "Islamabad",
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 4,
    name: "Ayesha Noor",
    designation: "HR Manager",
    department: "Human Resources",
    email: "ayesha@gmail.com",
    phone: "+92 303 4567890",
    salary: 90000,
    status: "Active",
    location: "Lahore",
    image: "https://i.pravatar.cc/150?img=44",
  },
  {
    id: 5,
    name: "Hamza Sheikh",
    designation: "Software Engineer",
    department: "Development",
    email: "hamza@gmail.com",
    phone: "+92 304 5678901",
    salary: 100000,
    status: "On Leave",
    location: "Multan",
    image: "https://i.pravatar.cc/150?img=13",
  },
  {
    id: 6,
    name: "Zainab Ali",
    designation: "Marketing Executive",
    department: "Marketing",
    email: "zainab@gmail.com",
    phone: "+92 305 6789012",
    salary: 65000,
    status: "Active",
    location: "Faisalabad",
    image: "https://i.pravatar.cc/150?img=45",
  },
];  return (
    <>
    <h2 className='text'>Company Employees</h2>
    <div className='cardsHol'>
   { employees.map((e) =>{
           return(
                 <div key={e.id}>
                     <ReusableCard name={e.name} location={e.location}  designation = {e.designation} status={e.status} image={e.image}/>
                 </div>

           )
    })}
    </div>
    </>
  )
}

export default App
