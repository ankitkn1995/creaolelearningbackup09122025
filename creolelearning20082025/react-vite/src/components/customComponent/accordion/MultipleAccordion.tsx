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
const MultipleAccordion = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  // const handleToggle=(id:number)=>{
  //     if(openItems.includes)
  // }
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
                  setOpenItems((prev: any) => {
                    if (prev.includes(ite.id)) {
                      return prev.filter((it: any) => ite.id !== it);
                    } else {
                      return [...prev, ite.id];
                    }
                  });
                }}
              >
                {openItems.includes(ite.id) ? '-' : '+'}
              </Button>
            </CardTitle>
          </CardHeader>
          {openItems.includes(ite.id) && (
            <CardContent>{ite.content}</CardContent>
          )}
        </Card>
      ))}
    </div>
  );
};

export default MultipleAccordion;
