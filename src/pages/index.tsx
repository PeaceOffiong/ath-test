import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DoctorDemo from "./DoctorDemo";
import { Box,  Text } from "@chakra-ui/react";

const BookingPage = () => {
  return (
    <>
      <Box pt={5} px={5} pb={"10px"} h="130px" w="100%">
        <Header />
      </Box>
      {/* <VStack align="stretch"> */}
      <Box mx={"20px"} bg={"#F9FAFB"} borderRadius={"30px"} mb="20px" p="40px">
        <Box color="#101828">
          <Text fontWeight="700" fontSize="32px" pb="40px">
            Migraine Illness with Agile Health Insurance
          </Text>
          <Text fontSize="20px" lineHeight="150%" fontWeight="600" pb={"30px"}>100+ Results</Text>
        </Box>
        <DoctorDemo />
      </Box>

      <Footer />
      {/* </VStack> */}
    </>
  );
};

export default BookingPage;
