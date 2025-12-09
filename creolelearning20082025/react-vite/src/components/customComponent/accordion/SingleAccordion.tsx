import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React, { useState } from 'react';
const items = [
  {
    id: 1,
    title: 'Accordion 1',
    content: 'This is the content for accordion 1.',
  },
  {
    id: 2,
    title: 'Accordion 2',
    content: 'This is the content for accordion 2.',
  },
  {
    id: 3,
    title: 'Accordion 3',
    content: 'This is the content for accordion 3.',
  },
];
const SingleAccordion = () => {
  const [openItem, setOpenItem] = useState(0);
  return (
    <div className="space-y-4">
      {items.map((ite) => (
        <Card key={ite.id} className="border">
          <CardHeader>
            <CardTitle className=" border-b-2 flex justify-between">
              <span>{ite.title}</span>
              <Button
                variant="ghost"
                onClick={() => {
                  console.log('muntiple acordion');
                  setOpenItem((prev)=>{
                    if(prev===ite.id){
                        return 0
                    }else{
                        return ite.id
                    }
                  })
                }}
              >
                {openItem === ite.id ? '-' : '+'}
              </Button>
            </CardTitle>
          </CardHeader>
         {openItem===ite.id &&  <CardContent>{ite.content}</CardContent>}
        </Card>
      ))}
    </div>
  );
};

export default SingleAccordion;
