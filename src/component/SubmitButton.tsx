import React from 'react'

const SubmitButton = ({children,className}: {children: React.ReactNode, className?: string}) => {
  return (
    <button type="submit" className={className}>{children}</button>
  )
}

export default SubmitButton