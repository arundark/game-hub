import { Game } from "@/hooks/useGames";
import { Box, Stack, Heading, Image } from "@chakra-ui/react";
import React from "react";

type Props = {
  game: Game;
};

const GameCard = ({ game }: Props) => {
  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden" boxShadow="md">
      <Image src={game.background_image} alt={game.name} />
      <Stack p={4}>
        <Heading size="md">{game.name}</Heading>
      </Stack>
    </Box>
  );
};

export default GameCard;
