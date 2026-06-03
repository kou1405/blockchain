const OliveTraceability = artifacts.require("OliveTraceability");

contract("OliveTraceability", (accounts) => {
  let oliveContract;
  const owner = accounts[0];
  const harvester = accounts[1];
  const miller = accounts[2];
  const certifier = accounts[3];
  const consumer = accounts[4];

  beforeEach(async () => {
    oliveContract = await OliveTraceability.new({ from: owner });
    await oliveContract.authorizeMiller(miller, { from: owner });
    await oliveContract.authorizeCertifier(certifier, { from: owner });
  });

  describe("Création de lots", () => {
    it("devrait créer un nouveau lot d'olives", async () => {
      const harvestDate = Math.floor(Date.now() / 1000);
      const tx = await oliveContract.createBatch(
        "Oueslati",
        "Kairouan",
        harvestDate,
        1000,
        { from: harvester }
      );

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "BatchCreated");
      assert.equal(tx.logs[0].args.batchId, 1);
      assert.equal(tx.logs[0].args.variety, "Oueslati");
      assert.equal(tx.logs[0].args.region, "Kairouan");
    });

    it("devrait rejeter un lot avec une variété vide", async () => {
      const harvestDate = Math.floor(Date.now() / 1000);
      try {
        await oliveContract.createBatch(
          "",
          "Kairouan",
          harvestDate,
          1000,
          { from: harvester }
        );
        assert.fail("Devrait rejeter");
      } catch (error) {
        assert(error.message.includes("Variety cannot be empty"));
      }
    });
  });

  describe("Pressage des olives", () => {
    beforeEach(async () => {
      const harvestDate = Math.floor(Date.now() / 1000);
      await oliveContract.createBatch(
        "Oueslati",
        "Kairouan",
        harvestDate,
        1000,
        { from: harvester }
      );
    });

    it("devrait enregistrer le pressage d'un lot", async () => {
      const pressDate = Math.floor(Date.now() / 1000);
      const tx = await oliveContract.recordPressing(
        1,
        "Pressage a froid",
        pressDate,
        { from: miller }
      );

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "BatchPressed");
      assert.equal(tx.logs[0].args.batchId, 1);
    });

    it("devrait rejeter le pressage si non autorisé", async () => {
      const pressDate = Math.floor(Date.now() / 1000);
      try {
        await oliveContract.recordPressing(
          1,
          "Pressage a froid",
          pressDate,
          { from: consumer }
        );
        assert.fail("Devrait rejeter");
      } catch (error) {
        assert(error.message.includes("Only authorized millers"));
      }
    });
  });

  describe("Certification et taux d'acidité", () => {
    beforeEach(async () => {
      const harvestDate = Math.floor(Date.now() / 1000);
      await oliveContract.createBatch(
        "Oueslati",
        "Kairouan",
        harvestDate,
        1000,
        { from: harvester }
      );
      const pressDate = Math.floor(Date.now() / 1000);
      await oliveContract.recordPressing(
        1,
        "Pressage a froid",
        pressDate,
        { from: miller }
      );
    });

    it("devrait certifier un lot avec taux d'acidité Extra Vierge", async () => {
      const tx = await oliveContract.certifyBatch(1, 500, { from: certifier });

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "BatchCertified");
      assert.equal(tx.logs[0].args.batchId, 1);
      assert.equal(tx.logs[0].args.acidity, 500);
    });

    it("devrait classer comme Extra Vierge si acidité <= 0.8%", async () => {
      await oliveContract.certifyBatch(1, 800, { from: certifier });
      const batch = await oliveContract.getBatch(1);
      assert.equal(batch.quality, 0); // ExtraVirgin = 0
    });

    it("devrait classer comme Vierge si acidité <= 2%", async () => {
      await oliveContract.certifyBatch(1, 1500, { from: certifier });
      const batch = await oliveContract.getBatch(1);
      assert.equal(batch.quality, 1); // Virgin = 1
    });

    it("devrait classer comme Lampante si acidité > 2%", async () => {
      await oliveContract.certifyBatch(1, 3000, { from: certifier });
      const batch = await oliveContract.getBatch(1);
      assert.equal(batch.quality, 2); // Lampante = 2
    });

    it("devrait verrouiller le taux d'acidité après certification", async () => {
      await oliveContract.certifyBatch(1, 500, { from: certifier });
      try {
        await oliveContract.certifyBatch(1, 600, { from: certifier });
        assert.fail("Devrait rejeter");
      } catch (error) {
        assert(error.message.includes("Acidity is already locked"));
      }
    });

    it("devrait rejeter la certification si non autorisé", async () => {
      try {
        await oliveContract.certifyBatch(1, 500, { from: consumer });
        assert.fail("Devrait rejeter");
      } catch (error) {
        assert(error.message.includes("Only authorized certifiers"));
      }
    });
  });

  describe("Mise en vente", () => {
    beforeEach(async () => {
      const harvestDate = Math.floor(Date.now() / 1000);
      await oliveContract.createBatch(
        "Oueslati",
        "Kairouan",
        harvestDate,
        1000,
        { from: harvester }
      );
      const pressDate = Math.floor(Date.now() / 1000);
      await oliveContract.recordPressing(
        1,
        "Pressage a froid",
        pressDate,
        { from: miller }
      );
      await oliveContract.certifyBatch(1, 500, { from: certifier });
    });

    it("devrait marquer un lot comme prêt à la vente", async () => {
      const tx = await oliveContract.markForSale(1, { from: owner });

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "BatchForSale");
      assert.equal(tx.logs[0].args.batchId, 1);
    });
  });

  describe("Consultation publique", () => {
    beforeEach(async () => {
      const harvestDate = Math.floor(Date.now() / 1000);
      await oliveContract.createBatch(
        "Oueslati",
        "Kairouan",
        harvestDate,
        1000,
        { from: harvester }
      );
      const pressDate = Math.floor(Date.now() / 1000);
      await oliveContract.recordPressing(
        1,
        "Pressage a froid",
        pressDate,
        { from: miller }
      );
      await oliveContract.certifyBatch(1, 500, { from: certifier });
    });

    it("devrait permettre la consultation publique d'un lot", async () => {
      const batch = await oliveContract.getBatch(1, { from: consumer });

      assert.equal(batch.variety, "Oueslati");
      assert.equal(batch.region, "Kairouan");
      assert.equal(batch.acidity, 500);
      assert.equal(batch.quality, 0); // ExtraVirgin
    });

    it("devrait retourner le statut correct", async () => {
      const status = await oliveContract.getBatchStatus(1);
      assert.equal(status, 2); // Certified
    });

    it("devrait retourner la qualité correcte", async () => {
      const quality = await oliveContract.getBatchQuality(1);
      assert.equal(quality, 0); // ExtraVirgin
    });

    it("devrait retourner le taux d'acidité correct", async () => {
      const acidity = await oliveContract.getBatchAcidity(1);
      assert.equal(acidity, 500);
    });
  });

  describe("Gestion des autorisations", () => {
    it("devrait autoriser un nouveau certifieur", async () => {
      const newCertifier = accounts[5];
      const tx = await oliveContract.authorizeCertifier(newCertifier, {
        from: owner,
      });

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "CertifierAuthorized");
    });

    it("devrait révoquer un certifieur", async () => {
      const tx = await oliveContract.revokeCertifier(certifier, {
        from: owner,
      });

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "CertifierRevoked");
    });

    it("devrait autoriser un nouveau moulin", async () => {
      const newMiller = accounts[5];
      const tx = await oliveContract.authorizeMiller(newMiller, {
        from: owner,
      });

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "MillerAuthorized");
    });

    it("devrait révoquer un moulin", async () => {
      const tx = await oliveContract.revokeMiller(miller, { from: owner });

      assert.equal(tx.logs.length, 1);
      assert.equal(tx.logs[0].event, "MillerRevoked");
    });
  });

  describe("Conversions de chaînes", () => {
    it("devrait convertir BatchStatus en string", async () => {
      const status0 = await oliveContract.getStatusString(0);
      const status1 = await oliveContract.getStatusString(1);
      const status2 = await oliveContract.getStatusString(2);
      const status3 = await oliveContract.getStatusString(3);

      assert.equal(status0, "Recolte");
      assert.equal(status1, "Presse au moulin");
      assert.equal(status2, "Certifie");
      assert.equal(status3, "Mis en vente");
    });

    it("devrait convertir OilQuality en string", async () => {
      const quality0 = await oliveContract.getQualityString(0);
      const quality1 = await oliveContract.getQualityString(1);
      const quality2 = await oliveContract.getQualityString(2);

      assert.equal(quality0, "Extra Vierge");
      assert.equal(quality1, "Vierge");
      assert.equal(quality2, "Lampante");
    });
  });
});
