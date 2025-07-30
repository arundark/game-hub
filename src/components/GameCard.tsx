import { Game } from "@/hooks/useGames";
import { Box, Stack, Heading, Image, HStack } from "@chakra-ui/react";
import { useColorModeValue } from "./ui/color-mode";
import React from "react";
import PlatformIconList from "./PlatformIconList";
import CriticScore from "./CriticScore";
import getCroppedImageUrl from "@/services/image-url";

type Props = {
  game: Game;
};

const GameCard = ({ game }: Props) => {
  const cardBg = useColorModeValue(undefined, "gray.700");
  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden" bg={cardBg}>
      <Image src={getCroppedImageUrl(game.background_image)} alt={game.name} />
      <Stack p={4}>
        <Heading size="md">{game.name}</Heading>
        <HStack justifyContent={"space-between"}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
      </Stack>
    </Box>
  );
};

export default GameCard;
