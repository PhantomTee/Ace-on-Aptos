import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";

// Initialize Aptos configuration for testnet
const aptosConfig = new AptosConfig({ network: Network.TESTNET });
export const aptos = new Aptos(aptosConfig);

/**
 * AptosService handles on-chain transactions requiring direct wallet approval.
 * These actions mutate state on the Aptos blockchain and require gas.
 * Methods here expect to receive the `signAndSubmitTransaction` function from the wallet adapter.
 */
export const aptosService = {
  /**
   * Account Creation / Initialization
   * Called to register a new user on-chain.
   */
  async createUserAccount(signAndSubmitTransaction: any) {
    const transaction = {
      data: {
        function: `${process.env.NEXT_PUBLIC_MODULE_ADDRESS}::socialfi::create_account`,
        typeArguments: [],
        functionArguments: [],
      },
    };
    return await signAndSubmitTransaction(transaction);
  },

  /**
   * Account Deletion
   * Called to delete an account from the on-chain registry.
   */
  async deleteUserAccount(signAndSubmitTransaction: any) {
    const transaction = {
      data: {
        function: `${process.env.NEXT_PUBLIC_MODULE_ADDRESS}::socialfi::delete_account`,
        typeArguments: [],
        functionArguments: [],
      },
    };
    return await signAndSubmitTransaction(transaction);
  },

  /**
   * Post Creation
   * Submits a new post to the blockchain (or stores a CID hash from Shelby).
   */
  async createPost(signAndSubmitTransaction: any, contentCid: string) {
    const transaction = {
      data: {
        function: `${process.env.NEXT_PUBLIC_MODULE_ADDRESS}::socialfi::create_post`,
        typeArguments: [],
        functionArguments: [contentCid],
      },
    };
    return await signAndSubmitTransaction(transaction);
  },

  /**
   * Post Deletion
   * Removes a post from the blockchain logic.
   */
  async deletePost(signAndSubmitTransaction: any, postId: number | string) {
    const transaction = {
      data: {
        function: `${process.env.NEXT_PUBLIC_MODULE_ADDRESS}::socialfi::delete_post`,
        typeArguments: [],
        functionArguments: [postId],
      },
    };
    return await signAndSubmitTransaction(transaction);
  },

  /**
   * Tipping
   * Sends APT to the post creator.
   */
  async tipCreator(signAndSubmitTransaction: any, creatorAddress: string, amount: number) {
    const transaction = {
      data: {
        function: "0x1::coin::transfer",
        typeArguments: ["0x1::aptos_coin::AptosCoin"],
        functionArguments: [creatorAddress, amount * 100000000], // Assuming 8 decimals for APT
      },
    };
    return await signAndSubmitTransaction(transaction);
  }
};
