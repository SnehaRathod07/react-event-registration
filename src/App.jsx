import React from "react"
import { useForm } from "react-hook-form"
import "./App.css"

function App() {
  const { register, handleSubmit, formState: { errors, touchedFields }, watch } = useForm({
    mode: "onBlur"
  })

  const onFormSubmit = (data) => {
    console.log("Event Registration Details:", data)
    alert("Registration Successful!")
  }

  return (
    <>
    <div className="app-container">
      <div className="event-form-card">
        <h2>Event Registration</h2>
        <p className="subtitle">Please fill in the details</p>
        <form onSubmit={handleSubmit(onFormSubmit)}>
          <div className="input-field">
            <label>Full Name</label>
            <input
              {...register("fullName", { required: "Full Name is required.", minLength: { value: 3, message: "Min 3 characters." } })}
              type="text"
              placeholder="Enter your name"
            />
            {errors.fullName && <p className="error">{errors.fullName.message}</p>}
          </div>

          <div className="input-field">
            <label>Email</label>
            <input
              {...register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email format." } })}
              type="email"
              placeholder="example@email.com"
            />
            {errors.email && <p className="error">{errors.email.message}</p>}
          </div>

          <div className="input-field">
            <label>Phone Number</label>
            <input
              {...register("phone", { required: "Phone number is required.", minLength: { value: 10, message: "Must be 10 digits." }, maxLength: { value: 10, message: "Must be 10 digits." }, pattern: { value: /^[0-9]+$/, message: "Only digits allowed." } })}
              type="tel"
              placeholder="Enter 10-digit number"
            />
            {errors.phone && 
            <p className="error">{errors.phone.message}</p>
            }
          </div>

          <div className="input-field">
            <label>Event Name</label>
            <input
              {...register("eventName", { required: "Event Name is required." })}
              type="text"
              placeholder="Enter event name"
            />
            {errors.eventName && 
            <p className="error">{errors.eventName.message}</p>
            }
          </div>

          <div className="input-field">
            <label>City</label>
            <input
              {...register("city", { required: "City is required." })}
              type="text"
              placeholder="Enter city"
            />
            {errors.city && 
            <p className="error">{errors.city.message}</p>
            }
          </div>

          <div className="input-field">
            <label>Number of Participants</label>
            <input
              {...register("participants", { required: "Number of participants is required." })}
              type="number"
              min="1"
              placeholder="Enter number"
            />
            {errors.participants && 
            <p className="error">{errors.participants.message}</p>
            }
          </div>

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
    </>
  )
}

export default App