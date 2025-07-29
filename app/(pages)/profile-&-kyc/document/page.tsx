"use clent"
import DocumentUploaded from '../../../../components/sections/documentUploaded/DocumentUploaded'
import VerifiedStatus from '../../../../components/sections/kycProfileHeader/verifiedStatus/VerifiedStatus'
import React from 'react'

const page = () => {
  return (
    <div>
        <VerifiedStatus />
        <DocumentUploaded />
    </div>
  )
}

export default page