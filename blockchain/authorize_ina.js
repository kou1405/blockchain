const { Web3 } = require('web3');
const rpcUrl = 'http://localhost:9545';
const web3 = new Web3(rpcUrl);

const OLIVE_CONTRACT_ADDRESS = '0x9790D2080e7D5B7a17acD6d7960b6228758a6363';
const OWNER_PRIVATE_KEY = '0xb2c4032339bca2d40335e2ff9600b12f97a398ee068ec5ed66dfb950cda57edd';
const OWNER_ADDRESS = '0x99E01bF8865b3D0dEE940405F9d6ee80cA0feb63';

const INA_ADDRESS = '0x33e359EF5dA9A390bf816d75f9F169B41202aD48';

const ABI = [
  {
    "inputs": [{ "name": "_miller", "type": "address" }],
    "name": "authorizeMiller",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "name": "_certifier", "type": "address" }],
    "name": "authorizeCertifier",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

async function authorize() {
    const contract = new web3.eth.Contract(ABI, OLIVE_CONTRACT_ADDRESS);
    
    const sendTx = async (method, ...args) => {
        const data = method(...args).encodeABI();
        const gas = await method(...args).estimateGas({ from: OWNER_ADDRESS });
        const tx = {
            from: OWNER_ADDRESS,
            to: OLIVE_CONTRACT_ADDRESS,
            data,
            gas,
            gasPrice: '20000000000'
        };
        const signed = await web3.eth.accounts.signTransaction(tx, OWNER_PRIVATE_KEY);
        return web3.eth.sendSignedTransaction(signed.rawTransaction);
    };

    console.log('Autorisation de Ina comme Moulinier...');
    await sendTx(contract.methods.authorizeMiller, INA_ADDRESS);
    console.log('Ina autorisée comme Moulinier.');

    console.log('Autorisation de Ina comme Laboratoire...');
    await sendTx(contract.methods.authorizeCertifier, INA_ADDRESS);
    console.log('Ina autorisée comme Laboratoire.');
}

authorize().catch(console.error);
