import React from 'react'
import SuperhumanLanding from '../app/Home/top'
import Home from './Home/center'
import SuperhumanSections from './Home/end'

const page = () => {
  return (
    <div>
      <SuperhumanLanding />
      <Home />
      <SuperhumanSections/>
    </div>
  )
}

export default page