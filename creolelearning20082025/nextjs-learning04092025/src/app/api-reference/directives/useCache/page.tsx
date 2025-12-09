"use cache"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'

const UseCachePage = async() => {
    const users = await getUsers()
  return (
   <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <h3 className="col-span-full text-2xl font-semibold mb-4">Cached Users</h3>
      
      {users.map((user: any) => (
        <Card key={user.id} className="shadow-md hover:shadow-lg transition rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg">{user.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-600">{user.phone}</p>
            <p className="text-sm text-gray-600">{user.company?.name}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default UseCachePage

async function getUsers(){
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    return res.json()
}