'use client'

import { AlertDialog, Button, Table} from "@heroui/react";
import Link from "next/link";



function Userpagetable({users , deleteuser}) {
    const handledeletebtn = async (userId) => {
      await deleteuser(userId)  

    }
  return (
    <div>
        
         <div>
             <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="">
          <Table.Header>
            <Table.Column isRowHeader>Name</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Country</Table.Column>
            <Table.Column>Action</Table.Column>
          </Table.Header>
          <Table.Body>
            { users.map( D => (
                          <Table.Row key={D._id}>
              <Table.Cell>{D.name}</Table.Cell>
              <Table.Cell>{D.email}</Table.Cell>
              <Table.Cell>{D.country}</Table.Cell>
              <Table.Cell className='flex gap-4'>
                <Link href={`/user/${D._id}`}>
                 <Button variant="tertiary">Details</Button>
                </Link>

                <Link href={'/'}>
                 
                <Button variant="outline">Edit</Button>
                </Link>
               
                 <AlertDialog >
      <Button variant="danger">Delete Project</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete project permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>My Awesome Project</strong> and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button onClick={() => handledeletebtn(D._id)} slot="close" variant="danger">
                Delete user
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
    
              </Table.Cell>
            </Table.Row>

            ))}
  
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
        </div>
        </div>
  )
}

export default Userpagetable