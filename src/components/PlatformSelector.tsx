import { Button, Box, Text } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";
import { useState } from "react";
import usePlatforms from "@/hooks/usePlatforms";

const PlatformSelector = () => {
  const { data, error } = usePlatforms();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState("Platform");

  if (error) return null;

  return (
    <Box position="relative">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        display="flex"
        alignItems="center"
        gap={2}
      >
        {selectedPlatform}
        <BsChevronDown />
      </Button>
      {isOpen && (
        <Box
          position="absolute"
          top="100%"
          left={0}
          bg="white"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="md"
          mt={1}
          minW="100%"
          zIndex={10}
          boxShadow="md"
          _dark={{
            bg: "gray.700",
            borderColor: "gray.600",
          }}
        >
          {data.map((platform, index) => (
            <Box
              key={index}
              p={3}
              cursor="pointer"
              _hover={{ bg: "gray.100", _dark: { bg: "gray.600" } }}
              onClick={() => {
                setSelectedPlatform(platform.name);
                setIsOpen(false);
              }}
            >
              <Text fontSize="sm">{platform.name}</Text>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default PlatformSelector;
