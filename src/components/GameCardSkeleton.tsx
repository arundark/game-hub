import { Box, Skeleton, SkeletonText, Stack } from "@chakra-ui/react";

const GameCardSkeleton = () => {
  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden">
      <Skeleton height="200px" />
      <Stack p={4}>
        <SkeletonText />
      </Stack>
    </Box>
  );
};

export default GameCardSkeleton;
