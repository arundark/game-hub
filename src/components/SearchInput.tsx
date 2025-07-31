import { Input, Box } from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";
import React from "react";

const SearchInput = () => {
  return (
    <Box position="relative">
      <Box
        position="absolute"
        left="3"
        top="50%"
        transform="translateY(-50%)"
        zIndex="2"
      >
        <BsSearch />
      </Box>
      <Input borderRadius={20} placeholder="Search games..." paddingLeft="10" />
    </Box>
  );
};

export default SearchInput;
