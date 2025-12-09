import React, { useEffect } from 'react'
import { Container, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { useProductStore } from '../store/product'
import ProductCard from '../components/ProductCard'
const HomePage = () => {
  const {products, fetchProducts} = useProductStore()
  useEffect(()=> { fetchProducts() },[fetchProducts])
  return (
    <Container maxW='container.xl' py={12}>
      <VStack>
        <Text
          fontSize={"30"}
          fontWeight={"bold"}
          bgGradient={"linear(to-l, cyan.400, blue.500)"}
          bgClip={"text"}>
            Current Product
        </Text>
        <SimpleGrid 
          width="full"
          spacing="10"
          columns={{
            base:1,
            md: 2,
            lg: 3}}>
            {
              products.map((product)=> (<ProductCard key={product._id} product={product}/>))
            }
        </SimpleGrid>
        {
          products.length === 0 && 
          (
            <Text fontSize='xl' textAlign={"center"} fontWeight='bold' color='gray.500'>
              No products found 😢{" "}
              <Link to={"/create"}>
                <Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
                  Create a product
                </Text>
              </Link>
            </Text>
          )
        }

      </VStack>
    </Container>
  )
}

export default HomePage