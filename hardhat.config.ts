import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import dotenv from "dotenv";
dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    rei: {
      url: `https://rpc.rei.network`,
      chainId: 97,
      accounts: [process.env.PRIVATE_KEY || ""],
    },
    hardhat: {
      chainId: 1337,
    },
  },
};

export default config;
