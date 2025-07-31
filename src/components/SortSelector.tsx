import { Button, Box, Text } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";
import { useState } from "react";

interface Props {
  onSelectSortOrder: (sortOrder: string) => void;
}

const SortSelector = ({ onSelectSortOrder }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Relevance");

  const sortOrders = [
    { value: "", label: "Relevance" },
    { value: "-added", label: "Date added" },
    { value: "name", label: "Name" },
    { value: "-released", label: "Release date" },
    { value: "-metacritic", label: "Popularity" },
    { value: "-rating", label: "Average rating" },
  ];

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
          {sortOrders.map((order, index) => (
            <Box
              key={index}
              p={3}
              cursor="pointer"
              _hover={{ bg: "gray.100", _dark: { bg: "gray.600" } }}
              onClick={() => {
                setSelectedSort(order.label);
                setIsOpen(false);
                onSelectSortOrder(order.value);
              }}
            >
              <Text fontSize="sm">{order.label}</Text>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default SortSelector;
