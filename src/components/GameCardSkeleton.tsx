import { Box, Skeleton, SkeletonText, Stack } from "@chakra-ui/react";
import { useColorModeValue } from "./ui/color-mode";

const GameCardSkeleton = () => {
  const cardBg = useColorModeValue(undefined, "gray.700");
  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden" bg={cardBg}>
      <Skeleton aspectRatio={600 / 400} />
      <Stack p={4}>
        <SkeletonText />
      </Stack>
    </Box>
  );
};

export default GameCardSkeleton;
