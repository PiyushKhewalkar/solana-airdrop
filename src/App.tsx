import './App.css'
import {WalletProvider, ConnectionProvider} from "@solana/wallet-adapter-react"
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import {WalletDisconnectButton, WalletMultiButton, WalletModalProvider} from "@solana/wallet-adapter-react-ui"
import { clusterApiUrl } from '@solana/web3.js'

import '@solana/wallet-adapter-react-ui/styles.css';
import { useMemo } from 'react'

import AirDrop from './components/AirDrop'


function App() {

  const network = WalletAdapterNetwork.Devnet

  const endpoint = useMemo(() => clusterApiUrl(network), [network])

  return (
    <>
      <ConnectionProvider endpoint={endpoint}>

        <WalletProvider wallets={[]} autoConnect>

          <WalletModalProvider>

            <div>
              <WalletMultiButton />
              <WalletDisconnectButton />
            </div>

            <AirDrop />

          </WalletModalProvider>

        </WalletProvider>

      </ConnectionProvider>
    </>
  )
}

export default App
