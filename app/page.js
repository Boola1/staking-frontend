"use client";
import { useState } from "react";
import { ethers } from "ethers";

// ВСТАВЬ СВОИ АДРЕСА СЮДА!
const CONTRACT_ADDRESS = "0x5fcECDCF53fbe296583f467b4fd716BbCeb76473";
const TOKEN_ADDRESS = "0xdA7aDCe4717d04f681dCb3728c109cf66ED78707";

export default function Home() {
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");

  const connect = async () => {
    const acc = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAccount(acc[0]);
  };

  const approve = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    
    const token = new ethers.Contract(
      TOKEN_ADDRESS,
      ["function approve(address,uint256)"],
      signer
    );
    
    const tx = await token.approve(
      CONTRACT_ADDRESS,
      ethers.parseUnits(amount, 18)
    );
    await tx.wait();
    alert("Approved!");
  };

  const stake = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ["function stake(uint256)"],
      signer
    );
    
    const tx = await contract.stake(
      ethers.parseUnits(amount, 18)
    );
    await tx.wait();
    alert("Staked!");
  };

  const unstake = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ["function unstake()"],
      signer
    );
    
    const tx = await contract.unstake();
    await tx.wait();
    alert("Unstaked!");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🔥 Staking DApp</h1>
      <button onClick={connect}>
        {account || "Connect Wallet"}
      </button>
      <br /><br />
      <input
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />
      <br /><br />
      <button onClick={approve}>Approve</button>
      <button onClick={stake}>Stake</button>
      <button onClick={unstake}>Unstake</button>
    </div>
  );
}