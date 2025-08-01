import { Input, Box } from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";
import React, { useRef } from "react";

interface Props {
  onSearch: (searchText: string) => void;
}

const SearchInput = ({ onSearch }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (inputRef.current) {
          onSearch(inputRef.current.value);
        }
      }}
    >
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
        <Input
          ref={inputRef}
          borderRadius={20}
          placeholder="Search games..."
          paddingLeft="10"
        />
      </Box>
    </form>
  );
};

export default SearchInput;
