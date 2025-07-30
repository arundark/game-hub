import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
} from "react-icons/fa";
import { Platform } from "@/hooks/useGames";
import { Box, Stack } from "@chakra-ui/react";

interface Props {
  platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  const iconMap: Record<string, React.ElementType> = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: SiNintendo,
    mac: FaApple,
    linux: FaLinux,
    ios: MdPhoneIphone,
    web: BsGlobe,
    android: FaAndroid,
  };
  return (
    <Stack direction="row" flexWrap="wrap" gap={2}>
      {platforms.map((platform) => {
        const Icon = iconMap[platform.slug];
        return (
          <Box key={platform.id} fontSize="lg" color="gray.600">
            {Icon ? <Icon color="gray.500" /> : platform.name}
          </Box>
        );
      })}
    </Stack>
  );
};

export default PlatformIconList;
