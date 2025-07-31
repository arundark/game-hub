import { Button, Box, Text } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";
import { useState } from "react";
import usePlatforms, { Platform } from "@/hooks/usePlatforms";

interface Props {
  onSelectPlatform: (platform: Platform) => void;
  selectedPlatform?: Platform | null;
}

const PlatformSelector = ({ onSelectPlatform, selectedPlatform }: Props) => {
  const { data, error } = usePlatforms();
  const [isOpen, setIsOpen] = useState(false);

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
        {selectedPlatform?.name || "Platforms"}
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
                onSelectPlatform(platform);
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
