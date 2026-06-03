// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title OliveTraceability
 * @dev Système de traçabilité pour l'huile d'olive tunisienne sur blockchain
 * Gère le cycle de vie complet des lots d'olives avec immuabilité des données
 */
contract OliveTraceability {
    
    // Énumération des états du cycle de vie
    enum BatchStatus { Harvested, Pressed, Certified, ForSale }
    
    // Énumération de la classification de qualité
    enum OilQuality { ExtraVirgin, Virgin, Lampante }
    
    /**
     * @dev Structure représentant un lot d'olives
     */
    struct OliveBatch {
        uint256 batchId;                    // Identifiant unique du lot
        string variety;                     // Variété d'olive (ex: Oueslati)
        string region;                      // Région de récolte (ex: Kairouan)
        uint256 harvestDate;                // Date de récolte (timestamp)
        uint256 harvestQuantity;            // Quantité récoltée en kg
        address harvester;                  // Adresse de l'agriculteur
        
        // Données de pressage
        uint256 pressDate;                  // Date du pressage
        string pressingMethod;              // Méthode de pressage
        address miller;                     // Adresse du moulinier
        
        // Données de certification
        uint256 acidity;                    // Taux d'acidité en millièmes (ex: 800 = 0.8%)
        OilQuality quality;                 // Classification de qualité
        uint256 certificationDate;          // Date de certification
        address certifier;                  // Adresse du laboratoire certifié
        bool acidityLocked;                 // Immuabilité du taux d'acidité
        
        // État et historique
        BatchStatus status;                 // État actuel du lot
        uint256 createdAt;                  // Timestamp de création
        uint256 updatedAt;                  // Timestamp de dernière mise à jour
    }
    
    // Mappings
    mapping(uint256 => OliveBatch) public batches;           // Lots par ID
    mapping(address => bool) public authorizedCertifiers;    // Laboratoires autorisés
    mapping(address => bool) public authorizedMillers;       // Moulins autorisés
    
    // Compteur pour les IDs de lots
    uint256 public batchCounter = 1;
    
    // Adresse du propriétaire du contrat
    address public owner;
    
    // Événements
    event BatchCreated(
        uint256 indexed batchId,
        string variety,
        string region,
        address indexed harvester,
        uint256 harvestDate
    );
    
    event BatchPressed(
        uint256 indexed batchId,
        address indexed miller,
        string pressingMethod,
        uint256 pressDate
    );
    
    event BatchCertified(
        uint256 indexed batchId,
        uint256 acidity,
        OilQuality quality,
        address indexed certifier,
        uint256 certificationDate
    );
    
    event BatchForSale(
        uint256 indexed batchId,
        uint256 timestamp
    );
    
    event CertifierAuthorized(address indexed certifier);
    event CertifierRevoked(address indexed certifier);
    event MillerAuthorized(address indexed miller);
    event MillerRevoked(address indexed miller);
    
    // Modifieurs
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlyAuthorizedCertifier() {
        require(authorizedCertifiers[msg.sender], "Only authorized certifiers can call this function");
        _;
    }
    
    modifier onlyAuthorizedMiller() {
        require(authorizedMillers[msg.sender], "Only authorized millers can call this function");
        _;
    }
    
    modifier batchExists(uint256 _batchId) {
        require(_batchId > 0 && _batchId < batchCounter, "Batch does not exist");
        _;
    }
    
    /**
     * @dev Constructeur - initialise le contrat
     */
    constructor() {
        owner = msg.sender;
        authorizedCertifiers[msg.sender] = true;
        authorizedMillers[msg.sender] = true;
    }
    
    /**
     * @dev Autorise un laboratoire à certifier les lots
     */
    function authorizeCertifier(address _certifier) public onlyOwner {
        require(_certifier != address(0), "Invalid address");
        authorizedCertifiers[_certifier] = true;
        emit CertifierAuthorized(_certifier);
    }
    
    /**
     * @dev Révoque l'autorisation d'un laboratoire
     */
    function revokeCertifier(address _certifier) public onlyOwner {
        authorizedCertifiers[_certifier] = false;
        emit CertifierRevoked(_certifier);
    }
    
    /**
     * @dev Autorise un moulin à presser les olives
     */
    function authorizeMiller(address _miller) public onlyOwner {
        require(_miller != address(0), "Invalid address");
        authorizedMillers[_miller] = true;
        emit MillerAuthorized(_miller);
    }
    
    /**
     * @dev Révoque l'autorisation d'un moulin
     */
    function revokeMiller(address _miller) public onlyOwner {
        authorizedMillers[_miller] = false;
        emit MillerRevoked(_miller);
    }
    
    /**
     * @dev Crée un nouveau lot d'olives (appelé par l'agriculteur)
     */
    function createBatch(
        string memory _variety,
        string memory _region,
        uint256 _harvestDate,
        uint256 _harvestQuantity
    ) public returns (uint256) {
        require(bytes(_variety).length > 0, "Variety cannot be empty");
        require(bytes(_region).length > 0, "Region cannot be empty");
        require(_harvestDate > 0, "Harvest date must be valid");
        require(_harvestQuantity > 0, "Harvest quantity must be greater than 0");
        
        uint256 newBatchId = batchCounter;
        
        OliveBatch storage batch = batches[newBatchId];
        batch.batchId = newBatchId;
        batch.variety = _variety;
        batch.region = _region;
        batch.harvestDate = _harvestDate;
        batch.harvestQuantity = _harvestQuantity;
        batch.harvester = msg.sender;
        batch.status = BatchStatus.Harvested;
        batch.createdAt = block.timestamp;
        batch.updatedAt = block.timestamp;
        
        batchCounter++;
        
        emit BatchCreated(newBatchId, _variety, _region, msg.sender, _harvestDate);
        
        return newBatchId;
    }
    
    /**
     * @dev Enregistre le pressage d'un lot (appelé par le moulinier)
     */
    function recordPressing(
        uint256 _batchId,
        string memory _pressingMethod,
        uint256 _pressDate
    ) public onlyAuthorizedMiller batchExists(_batchId) {
        OliveBatch storage batch = batches[_batchId];
        require(batch.status == BatchStatus.Harvested, "Batch must be in Harvested status");
        require(bytes(_pressingMethod).length > 0, "Pressing method cannot be empty");
        require(_pressDate > 0, "Press date must be valid");
        
        batch.pressDate = _pressDate;
        batch.pressingMethod = _pressingMethod;
        batch.miller = msg.sender;
        batch.status = BatchStatus.Pressed;
        batch.updatedAt = block.timestamp;
        
        emit BatchPressed(_batchId, msg.sender, _pressingMethod, _pressDate);
    }
    
    /**
     * @dev Enregistre la certification avec le taux d'acidité (appelé par le laboratoire agréé)
     * Le taux d'acidité est immuable une fois enregistré
     */
    function certifyBatch(
        uint256 _batchId,
        uint256 _acidity
    ) public onlyAuthorizedCertifier batchExists(_batchId) {
        OliveBatch storage batch = batches[_batchId];
        require(batch.status == BatchStatus.Pressed, "Batch must be in Pressed status");
        require(!batch.acidityLocked, "Acidity is already locked and cannot be modified");
        require(_acidity >= 0 && _acidity <= 10000, "Acidity must be between 0 and 10000 (0-10%)");
        
        batch.acidity = _acidity;
        batch.certificationDate = block.timestamp;
        batch.certifier = msg.sender;
        batch.acidityLocked = true; // Immuabilité
        
        // Classification automatique selon le taux d'acidité
        if (_acidity <= 800) {
            batch.quality = OilQuality.ExtraVirgin;
        } else if (_acidity <= 2000) {
            batch.quality = OilQuality.Virgin;
        } else {
            batch.quality = OilQuality.Lampante;
        }
        
        batch.status = BatchStatus.Certified;
        batch.updatedAt = block.timestamp;
        
        emit BatchCertified(_batchId, _acidity, batch.quality, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Marque un lot comme prêt à la vente (appelé par le propriétaire)
     */
    function markForSale(uint256 _batchId) public batchExists(_batchId) {
        OliveBatch storage batch = batches[_batchId];
        require(batch.status == BatchStatus.Certified, "Batch must be certified first");
        require(msg.sender == owner || msg.sender == batch.harvester, "Only owner or harvester can mark for sale");
        
        batch.status = BatchStatus.ForSale;
        batch.updatedAt = block.timestamp;
        
        emit BatchForSale(_batchId, block.timestamp);
    }
    
    /**
     * @dev Récupère les informations complètes d'un lot (consultation publique)
     */
    function getBatch(uint256 _batchId) public view batchExists(_batchId) returns (OliveBatch memory) {
        return batches[_batchId];
    }
    
    /**
     * @dev Récupère le statut actuel d'un lot
     */
    function getBatchStatus(uint256 _batchId) public view batchExists(_batchId) returns (BatchStatus) {
        return batches[_batchId].status;
    }
    
    /**
     * @dev Récupère la qualité d'un lot
     */
    function getBatchQuality(uint256 _batchId) public view batchExists(_batchId) returns (OilQuality) {
        return batches[_batchId].quality;
    }
    
    /**
     * @dev Récupère le taux d'acidité d'un lot
     */
    function getBatchAcidity(uint256 _batchId) public view batchExists(_batchId) returns (uint256) {
        return batches[_batchId].acidity;
    }
    
    /**
     * @dev Convertit l'énumération BatchStatus en string
     */
    function getStatusString(BatchStatus _status) public pure returns (string memory) {
        if (_status == BatchStatus.Harvested) return "Recolte";
        if (_status == BatchStatus.Pressed) return "Presse au moulin";
        if (_status == BatchStatus.Certified) return "Certifie";
        if (_status == BatchStatus.ForSale) return "Mis en vente";
        return "Inconnu";
    }
    
    /**
     * @dev Convertit l'énumération OilQuality en string
     */
    function getQualityString(OilQuality _quality) public pure returns (string memory) {
        if (_quality == OilQuality.ExtraVirgin) return "Extra Vierge";
        if (_quality == OilQuality.Virgin) return "Vierge";
        if (_quality == OilQuality.Lampante) return "Lampante";
        return "Inconnu";
    }
    
    /**
     * @dev Retourne le nombre total de lots créés
     */
    function getTotalBatches() public view returns (uint256) {
        return batchCounter - 1;
    }
}
