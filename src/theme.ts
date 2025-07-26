import { createSystem, defaultConfig } from "@chakra-ui/react";

const config = {
  ...defaultConfig,
  globalCss: {
    "html, body": {
      colorScheme: "dark",
    },
  },
};

const theme = createSystem(config);

export default theme;
