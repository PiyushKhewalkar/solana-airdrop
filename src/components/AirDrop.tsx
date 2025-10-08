import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { useState } from "react";


const AirDrop = () => {

    const {connection} = useConnection() 
    const wallet = useWallet()

    const [amountInSol, setAmountInSol] = useState<number>()

    const requestAirdrop = async(amountInSol: number) => {

        if (!wallet.publicKey) return console.error("public key is missing")

        await connection.requestAirdrop(
            wallet.publicKey,
            amountInSol * 1e9
        )

        console.log("Airdrop dropped!")

    }


    return (
        <>
        <input type="text" value={amountInSol} onChange={(e) => setAmountInSol(Number(e.target.value))} />
        <button onClick={() => requestAirdrop(amountInSol)}>
            Request AirDrop
        </button>
        </>
    )
}

export default AirDrop