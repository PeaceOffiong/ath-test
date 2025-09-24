import {
  Box,
  Flex,
  Input,
  IconButton,
  Button,
  HStack,
  Text,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
  SelectContent,
  SelectItem,
  createListCollection,
} from "@chakra-ui/react";
import { Search } from "lucide-react";

export default function Header() {
  const insuranceCollection = createListCollection({
    items: [
      { label: "Agile Health Insurance", value: "agile" },
      { label: "Other Insurance", value: "other" },
    ],
  });

  return (
    <Box
      as="header"
      bg="linear-gradient(230.9deg, rgba(205, 201, 255, 0.5) 16.67%, rgba(255, 236, 244, 0.5) 65.11%)"
      borderRadius="30px"
      h="100px"
      w="100%"
      zIndex={10}
    >
      <Flex align="center" gap={8} h="100%" px={10} py={5} w="100%" zIndex={10}>
        <Flex justify="space-between" align="center" h="60px" w="100%">
          {/* Search Bar */}
          <Flex
            bg="white"
            borderRadius="90px"
            boxShadow="0px 15px 30px 0px #00000014"
            align="center"
            w="540px"
            h="60px"
          >
            <Box px={5} py={"18px"} h={"100%"} borderRight="1px solid #EAECF0">
              <Input
                placeholder="Migraine"
                border="none"
                _focus={{ boxShadow: "none" }}
                borderRadius="0"
                h="100%"
                width="115px"
                fontSize={"16px"}
                p={"0"}
                color={"#101828"}
              />
            </Box>

            <Box px={5} py={"18px"} h={"100%"} borderRight="1px solid #EAECF0">
              <Input
                placeholder="40361"
                border="none"
                _focus={{ boxShadow: "none" }}
                borderRadius="0"
                textAlign="center"
                h="100%"
                w={"64px"}
                fontSize={"16px"}
                p={"0"}
                color={"#101828"}
              />
            </Box>
            <Box px={5} py={"18px"}>
              <Flex align={"center"} justify={"center"}>
                <SelectRoot
                  size="md"
                  w="188px"
                  collection={insuranceCollection}
                  position={"relative"}
                  color={"#101828"}
                  fontSize={"16px"}
                  p="0"
                >
                  <SelectTrigger
                    border="none"
                    borderRadius="0"
                    bg="white"
                    h="100%"
                    _focus={{ boxShadow: "none", outline: "none" }}
                    _hover={{ bg: "white" }}
                    outline="none"
                    p="0"
                  >
                    <SelectValueText
                      placeholder="Agile Health Insurance"
                      fontSize="16px"
                      px={"10px"}
                      p={"0"}
                    />
                    <Box
                      as="span"
                      display="inline-block"
                      w="0"
                      h="0"
                      ml="auto"
                      borderLeft="5px solid transparent"
                      borderRight="5px solid transparent"
                      borderTop="5px solid #475467"
                      p="0"
                    />
                  </SelectTrigger>

                  <SelectContent
                    zIndex={99999}
                    position="absolute"
                    top="100%"
                    left={0}
                    width="220px"
                    bg="white"
                    boxShadow="0px 4px 12px rgba(0, 0, 0, 0.15)"
                    borderRadius="8px"
                    border="1px solid #E2E8F0"
                    color={"black"}
                    mt={0}
                  >
                    <SelectItem item="agile">Agile Health Insurance</SelectItem>
                    <SelectItem item="other">Other Insurance</SelectItem>
                  </SelectContent>
                </SelectRoot>
              </Flex>
            </Box>

            <IconButton
              aria-label="Search"
              borderRadius="full"
              color="#FD1774"
              bg="#FFECF4"
              _hover={{ bg: "pink.200" }}
              m={1}
            >
              <Search />
            </IconButton>
          </Flex>
          {/* Right side links */}
          <HStack gap={4}>
            <Text cursor="pointer" _hover={{ textDecoration: "underline" }}>
              Contact Us
            </Text>
            <Button
              borderRadius="full"
              bg="black"
              color="white"
              px={6}
              _hover={{ bg: "gray.700" }}
            >
              Sign In
            </Button>
          </HStack>
        </Flex>
      </Flex>
    </Box>
  );
}
