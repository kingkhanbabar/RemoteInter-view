import { SignInButton } from '@clerk/clerk-react'
import React from 'react'

function App() {
  return (
    <div>
      <h1>Welcome to the APp</h1>
      <SignInButton mode='model' />
    </div>
  )
}

export default App
