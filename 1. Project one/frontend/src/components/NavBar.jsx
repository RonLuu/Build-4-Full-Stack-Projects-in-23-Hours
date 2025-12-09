import React from 'react'
import { Link } from 'react-router-dom'
import { Button, Container, Flex, HStack, Text, useColorMode } from '@chakra-ui/react'
import { LuSun, LuMoon, LuSquarePlus } from "react-icons/lu";

const NavBar = () => {
    const { colorMode, toggleColorMode } = useColorMode();

    return (
        <Container maxW="1140px" px="4">
            <Flex
                h="16"
                alignItems="center"
                justifyContent="space-between"
                flexDir={{ base: "column", sm: "row" }}>
                <Text
                    fontSize={{ base: "22px", sm: "28px" }}
                    fontWeight="bold"
                    bg="linear-gradient(to right, var(--chakra-colors-cyan-400), var(--chakra-colors-blue-500))"
                    bgClip="text"
                    color="transparent">
                    <Link to="/">PRODUCT STORE 🛒</Link>
                </Text>

                <HStack spacing="2">
                    <Link to="/create">
                        <Button><LuSquarePlus fontSize="20" /></Button>
                    </Link>
                    <Button onClick={toggleColorMode}>
                        {colorMode === "light" ? <LuMoon fontSize="20" /> : <LuSun fontSize="20"/>}
                    </Button>
                </HStack>
            </Flex>
        </Container>
    )
}

export default NavBar