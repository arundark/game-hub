import { HStack, Text } from "@chakra-ui/react";
import { ColorModeButton, useColorMode } from "@/components/ui/color-mode";
import React from "react";

const ColorModeSwitch = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <HStack>
      <ColorModeButton />
      <Text>{colorMode}</Text>
    </HStack>
  );
};

export default ColorModeSwitch;
