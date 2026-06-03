const Web3 = require('web3');
const web3 = new Web3('http://localhost:8545');

// ✅ يقرأ العنوان تلقائياً بعد كل deploy - لا حاجة لتعديل يدوي
const artifact = require('./build/contracts/OliveTraceability.json');
const networkId = Object.keys(artifact.networks).pop();
const OLIVE_CONTRACT_ADDRESS = artifact.networks[networkId].address;

const OWNER_ADDRESS     = '0x90F8bf6A479f320ead074411a4B0e7944Ea8c9C1';
const OWNER_PRIVATE_KEY = '0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d';
const MILLER_ADDRESS     = '0x22d491Bde2303f2f43325b2108D26f1eAbA1e32b';
const CERTIFIER_ADDRESS  = '0xE11BA2b4D45Eaed5996Cd0823791E0C93114882d';
const ABI = [
  { "inputs": [{ "name": "_miller", "type": "address" }], "name": "authorizeMiller", "type": "function" },
  { "inputs": [{ "name": "_certifier", "type": "address" }], "name": "authorizeCertifier", "type": "function" }
];

async function authorize() {
    const contract = new web3.eth.Contract(ABI, OLIVE_CONTRACT_ADDRESS);
    const sendTx = async (method, ...args) => {
        const data = method(...args).encodeABI();
        const gas = await method(...args).estimateGas({ from: OWNER_ADDRESS });
        const tx = { from: OWNER_ADDRESS, to: OLIVE_CONTRACT_ADDRESS, data, gas, gasPrice: '20000000000' };
        const signed = await web3.eth.accounts.signTransaction(tx, OWNER_PRIVATE_KEY);
        return web3.eth.sendSignedTransaction(signed.rawTransaction);
    };
    console.log('Autorisation en cours...');
    await sendTx(contract.methods.authorizeMiller, MILLER_ADDRESS);
    await sendTx(contract.methods.authorizeCertifier, CERTIFIER_ADDRESS);
    console.log('Succès : Rôles autorisés !');
}
authorize().catch(console.error);