import { Button, Box, Text } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";
import { useState } from "react";

const SortSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Relevance");

  const sortOptions = ["Relevance", "Date added", "Name"];

  return (
    <Box position="relative">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        display="flex"
        alignItems="center"
        gap={2}
      >
        Order by: {selectedSort}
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
          {sortOptions.map((option, index) => (
            <Box
              key={index}
              p={3}
              cursor="pointer"
              _hover={{ bg: "gray.100", _dark: { bg: "gray.600" } }}
              onClick={() => {
                setSelectedSort(option);
                setIsOpen(false);
              }}
            >
              <Text fontSize="sm">{option}</Text>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default SortSelector;
