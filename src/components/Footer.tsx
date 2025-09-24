import { Box, Flex, Image, Text, VStack } from "@chakra-ui/react";
import Logo from "@/assets/logo.svg";

interface FooterLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  logo?: string;
  logoAlt?: string;
  description?: string;
  sections?: FooterSection[];
  backgroundColor?: string;
  textColor?: string;
}

const FooterSection = ({ title, links }: FooterSection) => {
  return (
    <VStack align="start" flex={1} width={"190px"}>
      <Text
        fontSize="14px"
        fontWeight="semibold"
        color="white"
        textTransform="uppercase"
        letterSpacing="0.5px"
        pb={"10px"}
      >
        {title}
      </Text>
      <VStack align="start" gap={"10px"}>
        {links.map((link, index) => (
          <Text
            key={index}
            fontSize="14px"
            color="white"
            cursor="pointer"
            _hover={{ color: "white", textDecoration: "underline" }}
            onClick={link.onClick}
            as={link.href ? "a" : "span"}
            {...(link.href && { href: link.href })}
          >
            {link.label}
          </Text>
        ))}
      </VStack>
    </VStack>
  );
};

const defaultSections: FooterSection[] = [
  {
    title: "Services for Patients",
    links: [
      { label: "Doctor Search" },
      { label: "Appointment Booking" },
      { label: "Patient Reviews" },
    ],
  },
  {
    title: "Services for Doctors",
    links: [
      { label: "Profile Listing" },
      { label: "Appointment Management" },
      { label: "Patient Feedback" },
    ],
  },
  {
    title: "Contact Us",
    links: [{ label: "1-888-123-4567" }, { label: "help@bookadoc.com" }],
  },
];

export default function Footer({
  logo = Logo,
  logoAlt = "Company Logo",
  description = "BookADoc is a patient facing web / mobile application where patients can search and discover providers by illness, specialist or name of the provider.",
  sections = defaultSections,
  backgroundColor = "#101828",
  textColor = "white",
}: FooterProps) {
  return (
    <Box
      as="footer"
      bg={backgroundColor}
      px={{ base: "20px", md: "60px", lg: "120px" }}
      py="50px"
      width="100%"
    >
      <Flex>
        {/* Logo and Description Section */}
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={8}
          marginRight={"100px"}
        >
          <Box flex={1} position={"relative"}>
            <Image
              src={logo}
              alt={logoAlt}
              height="40px"
              width="180px"
              objectFit="contain"
              pb="10px"
              position={"relative"}
              left={"-25px"}
            />
            <Text
              fontSize="14px"
              lineHeight="150%"
              color={textColor}
              maxWidth="420px"
            >
              {description}
            </Text>
          </Box>
        </Flex>

        {/* Services and Contact Sections */}
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={8}
          justify="space-between"
          align="start"
        >
          {sections.map((section, index) => (
            <FooterSection key={index} {...section} />
          ))}
        </Flex>
      </Flex>
      {/* Divider */}

      <Box
        height="1px"
        bg="#4A5568"
        opacity={0.3}
        width="100%"
        marginTop={"30px"}
        marginBottom={"30px"}
      />

      <Text fontSize="14px" lineHeight="150%" color={"#F7F7F7"} maxWidth="100%" opacity={"50%"}>
        <Text fontSize="14px" lineHeight="150%">
          BookADoc is a patient facing web / mobile application where patients
          can search and discover providers by illness, specialist or name of
          the provider.
        </Text>

        <Text fontSize="14px" lineHeight="150%">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donecsed
          neque vitae nisl condimentum feugiat vitae et libero. Phasellus
          volutpat sapien aliquam mauris volutpat imperdiet Aenean eu elementum
          sem. Nullam convallis fermentum mauris, id luctus neque porta
          pulvinar.
        </Text>
      </Text>
    </Box>
  );
}
