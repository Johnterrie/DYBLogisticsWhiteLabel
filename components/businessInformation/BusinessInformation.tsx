"use client"
import CollapseCard from '../../components/sections/collapseCard/CollapseCard'
import PendingStatus from '../../components/sections/kycProfileHeader/PendingStatus'
import React from 'react'

const BusinessInformation = () => {
    
  return (
    <div className=''>
        <PendingStatus/>
        <CollapseCard />
        
    </div>
  )
}

export default BusinessInformation