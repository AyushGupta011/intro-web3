const contractAddress = "0x6dda8d4ef416041fb7d1df18d793311cf782c4cd";

const contractABI =[
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "newMessage",
				"type": "string"
			}
		],
		"name": "setMessage",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "message",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

let provider;
let signer;
let contract;

async function connectWallet() {
    await window.ethereum.request({ method: "eth_requestAccounts" });
    provider = new ethers.providers.Web3Provider(window.ethereum);
    signer = provider.getSigner();
    contract = new ethers.Contract(contractAddress, contractABI, signer);

    alert("Wallet Connected!");
    loadMessage();
}

async function setMessage() {
    const msg = document.getElementById("msgInput").value;
    const tx = await contract.setMessage(msg);
    await tx.wait();
    alert("Message saved!");
    loadMessage();
}

async function loadMessage() {
    const msg = await contract.message();
    document.getElementById("storedMsg").innerText = msg;
}
