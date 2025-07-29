import React from 'react'
import AccountSummary from '../../../components/sections/accountSummary/AccountSummary';
import ShipmentSummary from '../../../components/sections/shipmentSummary/ShipmentSummary';
import DashBoardHeadLine from '../../../components/sections/dashboardHeadline/DashboardHeadline';
import ActivityFeed from '../../../components/dashboard/activityFeeds/ActivityFeeds';
import ButtonGroup from '../../../components/sections/buttonGroup/ButtonGroup';

const page = () => {
  return (
    <div className='lg:px-30'>
        <DashBoardHeadLine />
        <AccountSummary />
        <ShipmentSummary />
        <div>
        <ActivityFeed />
        </div>
        <div>
          <ButtonGroup />
        </div>
    </div>
  )
}

export default page