import { SignInButton } from '@clerk/clerk-react'
import React from 'react'

/**
 * Render the root application UI with a welcome header and a Clerk SignInButton.
 *
 * @returns {JSX.Element} A div containing an h1 with "Welcome to the APp" and a Clerk SignInButton configured with mode 'model'.
 */
function App() {
  return (
    <div>
      <h1>Welcome to the APp</h1>
      <SignInButton mode='model' />
    </div>
  )
}

export default App