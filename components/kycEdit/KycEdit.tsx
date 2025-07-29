"use client"
import KycEditForm from '../../components/sections/kycEditForm/KycEditForm'
import ApprovedStatus from '../../components/sections/kycProfileHeader/ApprovedStatus'
import React from 'react'

const KycEdit = () => {
  return (
    <div>
        <ApprovedStatus />
        <KycEditForm />
    </div>
  )
}

export default KycEdit