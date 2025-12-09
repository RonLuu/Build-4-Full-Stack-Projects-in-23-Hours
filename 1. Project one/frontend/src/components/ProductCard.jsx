import {React, useState} from 'react'
import { FaEdit, FaTrash } from "react-icons/fa";
import {Box, Heading, HStack, IconButton, Image, Text, useColorModeValue, useToast, useDisclosure, 
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    VStack,
    Input,
    Button } from '@chakra-ui/react'
import { useProductStore } from '../store/product'

const ProductCard = ({product}) => 
{
  const textColor = useColorModeValue("gray.900", "gray.200")
  const bg = useColorModeValue("white", "gray.800")
  const [updatedProduct, setUpdatedProduct] = useState(product)
  const { deleteProduct, updateProduct } = useProductStore()
  const toast = useToast()
  const { isOpen, onOpen, onClose } = useDisclosure()

  const handleDeleteProduct = async (id) => {
    const {success, message} = await deleteProduct(id)
    if (!success) {
        toast({
            title: "Error",
            description: message,
            status: "error",
            isClosable: true,
        })
    } else {
        toast({
            title: "Success",
            description: message,
            status: "success",
            isClosable: true,
        })
    }   
  }

  const handleUpdateProduct = async (id, updatedProduct) => {
    const {success, message} = await updateProduct(id, updatedProduct)
    onClose()
      if (!success) {
          toast({
              title: "Error",
              description: message,
              status: "error",
              isClosable: true,
          })
      } else {
          toast({
              title: "Success",
              description: "Product updated successfully",
              status: "success",
              isClosable: true,
          })
      }
  }
  
  return (
    <Box
        shadow="lg"
        rounded="lg"
        overflow={"hidden"}
        transition={"all 0.3s"}
        _hover={{transform:"translateY(-5px)", shadow:"xl"}}
        bg={bg}>
            <Image src={product.image} alt={product.name} h={"300px"} w="full" objectFit="cover"/>
            <Box p={4}>
                <Heading as="h3" size="md" mb={2} color={textColor}>
                    {product.name}
                </Heading>
                <Text fontWeight={"bold"} fontSize={"xl"} color={textColor} mb={4}>
                    ${product.price}
                </Text>
                <HStack>
                    <IconButton icon={<FaEdit />} onClick={onOpen} colorScheme='blue'/>
                    <IconButton icon={<FaTrash/>} onClick={()=>handleDeleteProduct(product._id)} colorScheme='red'/>
                </HStack>
            </Box>
            <Modal isOpen={isOpen} onClose={onClose}>
              <ModalOverlay />
              <ModalContent>
                  <ModalHeader>Update Product</ModalHeader>
                  <ModalCloseButton/>
                  <ModalBody>
                    <VStack spacing="4">
                        <Input 
                            placeholder="Product name" 
                            name='name' 
                            value={updatedProduct.name}
                            onChange={(e)=>setUpdatedProduct({...updatedProduct, name:e.target.value})}/>
                        <Input 
                            placeholder="Product price" 
                            name='price' 
                            type='number' 
                            value={updatedProduct.price}
                            onChange={(e)=>setUpdatedProduct({...updatedProduct, price:e.target.value})} />
                        <Input 
                            placeholder="Image URL" 
                            name='image' 
                            value={updatedProduct.image}
                            onChange={(e)=>setUpdatedProduct({...updatedProduct, image:e.target.value})} />
                    </VStack>
                  </ModalBody>
                  <ModalFooter justifyContent='center'>
                    <Button colorScheme='blue' onClick={() => handleUpdateProduct(product._id, updatedProduct)}>Update</Button>
                  </ModalFooter>
              </ModalContent>
            </Modal>
    </Box>
  )
}

export default ProductCard