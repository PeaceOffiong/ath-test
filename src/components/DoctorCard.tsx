import {
  Box,
  Button,
  Flex,
  HStack,
  Text,
  VStack,
  Icon,
  Badge,
  Image,
} from "@chakra-ui/react";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { useState } from "react";
import infoIcon from "@/assets/info-icon.svg";
import infoIconGray from "@/assets/info-icon-gray.svg";
import LocationPin from "@/assets/locationPin.svg";
import ArrowRight from "@/assets/arrowRight.svg";
import ArrowLeft from "@/assets/arrowLeft.svg";
import CalendarIcon from "@/assets/calendarIcon.svg";

interface TimeSlot {
  time: string;
  isSelected?: boolean;
}

interface CalendarDay {
  day: string;
  date: string;
  timeSlots?: TimeSlot[];
  hasMoreSlots?: boolean;
  isSelectedDay?: boolean;
}

export interface DoctorCardProps {
  id: string;
  isFavorited: boolean;
  hasBookedBefore?: boolean;
  profileImageUrl?: string;
  profileImages?: string[];
  initials?: string;
  name: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  insuranceProviders: string[];
  showBookAgainButton?: boolean;
  showBookAppointmentButton?: boolean;
  calendar?: CalendarDay[];
  onFavoriteToggle?: (id: string) => void;
  onMoreInfo?: (id: string) => void;
  onBookAgain?: (id: string) => void;
  onBookAppointment?: (id: string) => void;
  onTimeSlotSelect?: (id: string, day: string, time: string) => void;
  onCalendarScroll?: (direction: "left" | "right") => void;
  otherNotification?: boolean;
  reviewImgs: string[];
}

// Calendar subcomponent
const CalendarSection = ({
  calendar,
  onTimeSlotSelect,
  //   onCalendarScroll,
  doctorId,
}: {
  calendar?: CalendarDay[];
  onTimeSlotSelect?: (id: string, day: string, time: string) => void;
  onCalendarScroll?: (direction: "left" | "right") => void;
  doctorId: string;
}) => {
  const safeCalendar = calendar ?? [];
  // selected day index (default to first marked or 0)
  const initiallySelected = Math.max(
    0,
    safeCalendar.findIndex((d) => d.isSelectedDay)
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState(initiallySelected);

  return safeCalendar.length === 0 ? null : (
    <Box bg="white" position="relative">
      <HStack align="center">
        <Box
          as="span"
          display="inline-block"
          w="0"
          h="0"
          ml="auto"
          borderBottom="7px solid transparent"
          borderTop="7px solid transparent"
          borderRight="7px solid #475467"
          p="0"
        />

        <HStack overflowX="auto" h="84px" flex={1} gap={0} px={2}>
          {safeCalendar.map((day, index) => {
            const isSelected = index === selectedDayIndex;
            const isWeekend = day.day === "SUN" || day.day === "SAT";

            return (
              <Box key={index} position="relative" display="flex">
                <VStack
                  gap={1}
                  h="83px"
                  w="90px"
                  border="1px solid #EAECF0"
                  borderRadius="15px"
                  cursor="pointer"
                  onClick={() => setSelectedDayIndex(index)}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  bg={isSelected ? "#F2F1FF" : "white"}
                  //   bg={isWeekend ? "#F9FAFB": "white"}
                  borderColor={isSelected ? "#7A5AF8" : "#EAECF0"}
                  transition="all 0.2s"
                  mx="11.5px"
                >
                  <Text
                    fontSize="14px"
                    fontWeight={isSelected ? "600" : "500"}
                    color={
                      isWeekend ? "#98A2B3" : isSelected ? "#7A5AF8" : "#344054"
                    }
                  >
                    {day.day}
                  </Text>
                  <Text
                    fontSize="16px"
                    fontWeight={isSelected ? "600" : "500"}
                    color={
                      isWeekend ? "#98A2B3" : isSelected ? "#7A5AF8" : "#344054"
                    }
                  >
                    {day.date}
                  </Text>
                </VStack>

                {/* Vertical separator line */}
                {index < safeCalendar.length - 1 && (
                  <Box
                    position="absolute"
                    right="-1px"
                    top="0"
                    bottom="0"
                    w="1px"
                    bg="#EAECF0"
                  />
                )}
              </Box>
            );
          })}
        </HStack>

        <Box
          as="span"
          display="inline-block"
          w="0"
          h="0"
          borderBottom="7px solid transparent"
          borderTop="7px solid transparent"
          borderLeft="7px solid #475467"
          p="0"
        />
      </HStack>

      {/* Time slots section - show all available times for each day */}
      <Box mt={4} ml={"28px"}>
        <HStack gap={0} align="start">
          {safeCalendar.map((day, dayIndex) => (
            <Box
              key={dayIndex}
              position="relative"
              display="flex"
              flexDirection="column"
            >
              <VStack gap={1} w="90px" mx="10px" mr={"10px"}>
                {day.timeSlots && day.timeSlots.length > 0 ? (
                  day.timeSlots.map((slot, slotIndex) => (
                    <Button
                      key={slotIndex}
                      w="90px"
                      h="44px"
                      variant={slot.isSelected ? "solid" : "outline"}
                      bg={slot.isSelected ? "#F2F1FF" : "white"}
                      color={slot.isSelected ? "#7A5AF8" : "#344054"}
                      borderColor={slot.isSelected ? "#7A5AF8" : "#EAECF0"}
                      borderRadius="8px"
                      fontSize="14px"
                      fontWeight="500"
                      cursor="pointer"
                      boxShadow="0px 5px 10px 0px rgba(0, 0, 0, 0.05)"
                      onClick={() =>
                        onTimeSlotSelect?.(
                          doctorId,
                          `${day.day} ${day.date}`,
                          slot.time
                        )
                      }
                      _hover={{
                        bg: slot.isSelected ? "#E6E0FF" : "#F9FAFB",
                        borderColor: slot.isSelected ? "#7A5AF8" : "#D0D5DD",
                      }}
                      transition="all 0.2s"
                      mb={1}
                    >
                      {slot.time}
                    </Button>
                  ))
                ) : (
                  <></>
                )}

                {/* See More button */}
                {day.hasMoreSlots && (
                  <Button
                    fontSize="14px"
                    color="#101828"
                    h="44px"
                    w="90px"
                    textDecoration="underline"
                    bg="white"
                    p={0}
                  >
                    See More
                  </Button>
                )}
              </VStack>

              {/* Vertical separator line for time slots */}
              {dayIndex < safeCalendar.length - 1 && (
                <Box
                  position="absolute"
                  right="-1px"
                  top="0"
                  bottom="0"
                  w="1px"
                  bg="#EAECF0"
                />
              )}
            </Box>
          ))}
        </HStack>
      </Box>
    </Box>
  );
};

// Image Carousel Component
const ImageCarousel = ({
  images,
  initials,
  name,
}: {
  images?: string[];
  initials?: string;
  name: string;
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const imagesToShow = images && images.length > 0 ? images : [];
  const hasMultipleImages = imagesToShow.length > 1;

  const nextImage = () => {
    if (hasMultipleImages) {
      setCurrentImageIndex((prev) => (prev + 1) % imagesToShow.length);
    }
  };

  const prevImage = () => {
    if (hasMultipleImages) {
      setCurrentImageIndex(
        (prev) => (prev - 1 + imagesToShow.length) % imagesToShow.length
      );
    }
  };

  return (
    <Box
      w="150px"
      h="150px"
      borderRadius="20px"
      bg="gray.200"
      overflow="hidden"
      position="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      alignSelf={"flex-start"}
    >
      {imagesToShow.length > 0 ? (
        <Image
          src={imagesToShow[currentImageIndex]}
          alt={name}
          width="100%"
          height="100%"
          objectFit="cover"
        />
      ) : (
        <Box
          w="100%"
          h="100%"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Text fontSize="lg" fontWeight="bold" color="gray.600">
            {initials ||
              name
                .split(" ")
                .map((n) => n[0])
                .join("")}
          </Text>
        </Box>
      )}

      {/* Navigation Arrows - Show on hover if multiple images */}
      {hasMultipleImages && isHovered && (
        <>
          <Button
            position="absolute"
            left="8px"
            top="50%"
            transform="translateY(-50%)"
            size="sm"
            bg="#FFFFFF"
            color="#475467"
            borderRadius="full"
            w="24px"
            h="24px"
            minW="28px"
            minH={"28px"}
            p="0"
            onClick={prevImage}
            _hover={{ bg: "rgba(0,0,0,0.7)" }}
          >
            <Image src={ArrowLeft} />
          </Button>
          <Button
            position="absolute"
            right="8px"
            top="50%"
            transform="translateY(-50%)"
            size="sm"
            bg="#FFFFFF"
            color="#475467"
            borderRadius="full"
            w="24px"
            h="24px"
            minW="28px"
            minH={"28px"}
            p="0"
            onClick={nextImage}
            _hover={{ bg: "rgba(0,0,0,0.7)" }}
          >
            <Image src={ArrowRight} />
          </Button>
        </>
      )}

      {/* Pagination Dots - Show if multiple images */}
      {hasMultipleImages && (
        <HStack
          position="absolute"
          bottom="8px"
          left="50%"
          transform="translateX(-50%)"
          gap={1}
        >
          {imagesToShow.map((_, index) => (
            <Box
              key={index}
              w="8px"
              h="8px"
              borderRadius="full"
              bg={
                index === currentImageIndex ? "white" : "rgba(255,255,255,0.5)"
              }
              cursor="pointer"
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </HStack>
      )}
    </Box>
  );
};

// Main DoctorCard component
export default function DoctorCard({
  id,
  isFavorited,
  hasBookedBefore = false,
  profileImageUrl,
  profileImages,
  initials,
  name,
  title,
  location,
  rating,
  reviewCount,
  insuranceProviders,
  showBookAgainButton = false,
  showBookAppointmentButton = false,
  calendar,
  onFavoriteToggle,
  onMoreInfo,
  onBookAgain,
  onBookAppointment,
  onTimeSlotSelect,
  onCalendarScroll,
  otherNotification,
  reviewImgs,
}: DoctorCardProps) {
  const [isSelected, setIsSelected] = useState(false);
  const hasCalendar = !!(calendar && calendar.length);
  return (
    <Box
      bg="white"
      borderRadius="20px"
      p={"25px"}
      shadow="sm"
      border={isSelected ? "2px solid #7A5AF8" : "1px solid #EAECF0"}
      borderColor="gray.200"
      w="full"
      maxW="890px"
      h={hasCalendar ? "auto" : "256px"}
      onClick={() => setIsSelected(true)}
    >
      {/* Booked before banner */}
      {hasBookedBefore && (
        <Badge
          colorScheme="green"
          mb={"25px"}
          fontSize="14px"
          height={"31px"}
          w={"full"}
          bg={"#F9FAFB"}
          borderRadius={"8px"}
          p={"0"}
          color={"#475467"}
        >
          <Image src={infoIconGray} px={"10px"}></Image>
          You booked this provider in the past
        </Badge>
      )}
      {otherNotification && (
        <Badge
          mb={"25px"}
          fontSize="14px"
          height={"31px"}
          w={"full"}
          bg={"#FEF0C7"}
          borderRadius={"8px"}
          p={"0"}
          color={"#705402"}
        >
          <Image src={infoIcon} px={"10px"}></Image>
          Lorem ipsum dolor sit amet cosecteuer.
          <Text color={"#101828"} textDecoration="underline">
            View details
          </Text>
        </Badge>
      )}

      {/* Doctor information */}
      <Flex mb={4} position={"relative"}>
        {/* Header with favorite button and action buttons */}
        <Flex justify="space-between" align="flex-start" mb={4}>
          <Button
            position={"absolute"}
            size="sm"
            p={2}
            h={"32px"}
            w={"32px"}
            bg="white"
            zIndex={99999}
            left={"8px"}
            top={"8px"}
            borderRadius="80px"
            onClick={() => onFavoriteToggle?.(id)}
            color={isFavorited ? "#FD1774" : "#475467"}
            _hover={{
              bg: "white",
              color: isFavorited ? "red.600" : "red.500",
              boxShadow: "none",
              outline: "none",
              border: "0",
            }}
            _focus={{ boxShadow: "none", outline: "0" }}
          >
            <Icon
              as={isFavorited ? FaHeart : FaRegHeart}
              boxSize={5}
              fill={isFavorited ? "currentColor" : "#475467"}
              stroke={isFavorited ? "none" : "#475467"}
              strokeWidth={!isFavorited ? "1.6px" : "0"}
            />
          </Button>
        </Flex>
        <ImageCarousel
          images={
            profileImages || (profileImageUrl ? [profileImageUrl] : undefined)
          }
          initials={initials}
          name={name}
        />

        <VStack align="flex-start" gap={0} ml={"20px"} lineHeight={"150%"}>
          <Text fontSize="20px" fontWeight="600" color="#101828" mb={1}>
            {name}
          </Text>
          <Text fontSize="sm" color="#101828" mb={1}>
            {title}
          </Text>
          <Text
            fontSize="sm"
            color="#101828"
            display={"flex"}
            alignItems={"center"}
            justifyItems={"center"}
            gap={"7px"}
          >
            <Image src={LocationPin} h={"13.66px"} w={"12px"}></Image>
            {location}
          </Text>

          <HStack gap={"5px"} mt={"9px"}>
            <HStack gap={1}>
              <Box
                width={"59px"}
                h={"21px"}
                display={"flex"}
                gap={"5px"}
                alignItems={"center"}
                justifyContent={"center"}
                bg={"#FDEAD7"}
              >
                <Icon as={FaStar} color="#EF6820" h={"16px"} w={"16px"} />
                <Text fontSize="14px" fontWeight="600" color={"#EF6820"}>
                  {rating.toFixed(2)}
                </Text>
              </Box>
            </HStack>
            <Text fontSize="sm" color="gray.500" textDecoration={"underline"}>
              ({reviewCount} reviews)
            </Text>
          </HStack>

          <HStack gap={"10px"} mt={"9px"}>
            <HStack gap={0} position={"relative"}>
              {reviewImgs?.slice(0, 3).map((img, index) => (
                <Box
                  key={index}
                  w="20px"
                  h="20px"
                  borderRadius="full"
                  overflow="hidden"
                  border="2px solid white"
                  ml={index === 0 ? 0 : "-8px"}
                >
                  <Image src={img} w="100%" h="100%" objectFit="cover" />
                </Box>
              ))}
            </HStack>
            <Text fontSize="14px" color="#101828">
              {insuranceProviders[0]}, and {insuranceProviders.length - 1}+ more
              insurance accepted
            </Text>
          </HStack>
        </VStack>

        <HStack gap={2} align={"flex-start"}>
          <Button
            size="sm"
            height={"40px"}
            borderRadius={"1000px"}
            bg={"white"}
            border={"1px solid #EAECF0"}
            colorScheme="blue"
            onClick={() => onMoreInfo?.(id)}
            fontSize={"14px"}
            color={"#101828"}
            font-weight={"500px"}
            boxShadow="0px 5px 10px 0px rgba(0, 0, 0, 0.05)"
          >
            <Image src={infoIconGray} />
            More Info
          </Button>
          {showBookAgainButton && (
            <Button
              size="sm"
              colorScheme="blue"
              borderRadius={"1000px"}
              fontSize={"14px"}
              onClick={() => onBookAgain?.(id)}
              boxShadow="0px 5px 10px 0px rgba(0, 0, 0, 0.05)"
            >
              <Image src={CalendarIcon} h={"20px"} w={"20px"} />
              Book Again
            </Button>
          )}
          {showBookAppointmentButton && (
            <Button
              size="sm"
              fontSize={"14px"}
              colorScheme="blue"
              onClick={() => onBookAppointment?.(id)}
              borderRadius={"1000px"}
              boxShadow="0px 5px 10px 0px rgba(0, 0, 0, 0.05)"
            >
              <Image src={CalendarIcon} h={"20px"} w={"20px"} />
              Book Appointment
            </Button>
          )}
        </HStack>
      </Flex>

      <Box
        height="1px"
        bg="#EAECF0"
        opacity={0.3}
        width="100%"
        marginTop={"25px"}
        marginBottom={"25px"}
      />

      {/* Calendar section */}
      <CalendarSection
        calendar={calendar}
        onTimeSlotSelect={onTimeSlotSelect}
        onCalendarScroll={onCalendarScroll}
        doctorId={id}
      />
    </Box>
  );
}
