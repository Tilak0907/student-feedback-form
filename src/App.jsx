import React, { useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { data, error } = await supabase
      .from('students')
      .insert([{ name, email, feedback }])
    if (error) {
      setMessage('Error submitting form: ' + error.message)
    } else {
      setMessage('Form submitted successfully!')
      setName('')
      setEmail('')
      setFeedback('')
    }
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h1>Student Feedback Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />
        <textarea
          placeholder="Feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
        /><br /><br />
        <button type="submit">Submit</button>
      </form>
      <p>{message}</p>
    </div>
  )
}

export default App
