const { Web3 } = require('web3');
const fs = require('fs');
const path = require('path');

const web3 = new Web3('http://127.0.0.1:9545');
const contractArtifact = JSON.parse(fs.readFileSync(path.join(__dirname, 'build/contracts/OliveTraceability.json'), 'utf8'));
const contractAddress = '0x9790D2080e7D5B7a17acD6d7960b6228758a6363';
const contract = new web3.eth.Contract(contractArtifact.abi, contractAddress);

async function runTest() {
    const accounts = await web3.eth.getAccounts();
    const owner = accounts[0];
    const harvester = accounts[1];
    const miller = accounts[2];
    const certifier = accounts[3];

    console.log('--- Début du test du cycle de vie OliveChain ---');

    // 1. Autoriser le moulinier et le laboratoire
    console.log('1. Autorisation des acteurs par le propriétaire...');
    await contract.methods.authorizeMiller(miller).send({ from: owner, gasPrice: '20000000000' });
    await contract.methods.authorizeCertifier(certifier).send({ from: owner, gasPrice: '20000000000' });
    console.log('   Moulinier et Laboratoire autorisés.');

    // 2. Créer un lot (Récolte)
    console.log('2. Création d\'un lot par l\'agriculteur...');
    const harvestDate = Math.floor(Date.now() / 1000);
    const createTx = await contract.methods.createBatch('Oueslati', 'Kairouan', harvestDate, 500).send({ from: harvester, gas: 500000, gasPrice: '20000000000' });
    const batchId = createTx.events.BatchCreated.returnValues.batchId;
    console.log(`   Lot créé avec succès. ID: ${batchId}`);

    // 3. Enregistrer le pressage
    console.log('3. Enregistrement du pressage par le moulinier...');
    const pressDate = harvestDate + 86400; // +1 jour
    await contract.methods.recordPressing(batchId, 'Pression à froid', pressDate).send({ from: miller, gas: 500000, gasPrice: '20000000000' });
    console.log('   Pressage enregistré.');

    // 4. Certifier le lot
    console.log('4. Certification du lot par le laboratoire...');
    await contract.methods.certifyBatch(batchId, 500).send({ from: certifier, gas: 500000, gasPrice: '20000000000' }); // 0.5% acidité
    console.log('   Lot certifié (Qualité: Extra Vierge).');

    // 5. Mettre en vente
    console.log('5. Mise en vente par l\'agriculteur...');
    await contract.methods.markForSale(batchId).send({ from: harvester, gas: 500000, gasPrice: '20000000000' });
    console.log('   Lot mis en vente.');

    // 6. Vérifier les données finales
    const batchData = await contract.methods.getBatch(batchId).call();
    console.log('\n--- Résumé du lot testé ---');
    console.log(`ID: ${batchData.batchId}`);
    console.log(`Variété: ${batchData.variety}`);
    console.log(`Région: ${batchData.region}`);
    console.log(`Acidité: ${Number(batchData.acidity) / 1000}%`);
    console.log(`Statut final: ${Number(batchData.status)} (Mis en vente)`);
    console.log('--- Test terminé avec succès ---');
}

runTest().catch(err => {
    console.error('Erreur lors du test:', err);
    process.exit(1);
});
