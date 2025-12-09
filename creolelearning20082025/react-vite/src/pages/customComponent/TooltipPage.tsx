import Tooltip from '@/components/customComponent/Tooltip'
import { Button } from '@/components/ui/button'
import React from 'react'

const TooltipPage = () => {
  return (
     <div className="p-6 flex space-x-6">
      <Tooltip text="I am above! (top)" position="top">
        <Button>Hover Me (Top)</Button>
      </Tooltip>

      <Tooltip text="I am on the right!" position="right">
        <Button>Hover Me (Right)</Button>
      </Tooltip>

      <Tooltip text="I am below!" position="bottom">
        <Button>Hover Me (Bottom)</Button>
      </Tooltip>

      <Tooltip text="I am on the left!" position="left">
        <Button>Hover Me (Left)</Button>
      </Tooltip>
    </div>
  )
}

export default TooltipPage
