"use client"
import PendingStatus from '../../components/sections/kycProfileHeader/PendingStatus'
import ReviewCollapseCard from '../sections/reviewCollapseCard/ReviewCollapseCard'
import React from 'react'

const ReviewSetup = () => {
  return (
    <div>
        <PendingStatus />
        <ReviewCollapseCard />
    </div>
  )
}

export default ReviewSetup