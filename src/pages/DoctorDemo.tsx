import { VStack, Container, Flex, Box } from "@chakra-ui/react";
import DoctorCard from "../components/DoctorCard";
import { mockDoctors, mockEventHandlers } from "../data/mockDoctors";

export default function DoctorDemo() {
  return (
    <Container p={0}>
      <Flex m={0} p={0}>
        <VStack m={0} p={0}>
          <VStack gap={"30px"} >
            {mockDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} {...doctor} {...mockEventHandlers} />
            ))}
          </VStack>
        </VStack>

        <Box></Box>
      </Flex>
    </Container>
  );
}
