import { useEffect, useState } from 'react';
import Web3 from 'web3';

// ABI du contrat OliveTraceability
const OLIVE_CONTRACT_ABI = [
  {
    inputs: [
      { name: '_variety', type: 'string' },
      { name: '_region', type: 'string' },
      { name: '_harvestDate', type: 'uint256' },
      { name: '_harvestQuantity', type: 'uint256' },
    ],
    name: 'createBatch',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { name: '_batchId', type: 'uint256' },
      { name: '_pressingMethod', type: 'string' },
      { name: '_pressDate', type: 'uint256' },
    ],
    name: 'recordPressing',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { name: '_batchId', type: 'uint256' },
      { name: '_acidity', type: 'uint256' },
    ],
    name: 'certifyBatch',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: '_batchId', type: 'uint256' }],
    name: 'getBatch',
    outputs: [
      {
        components: [
          { name: 'batchId', type: 'uint256' },
          { name: 'variety', type: 'string' },
          { name: 'region', type: 'string' },
          { name: 'harvestDate', type: 'uint256' },
          { name: 'harvestQuantity', type: 'uint256' },
          { name: 'harvester', type: 'address' },
          { name: 'pressDate', type: 'uint256' },
          { name: 'pressingMethod', type: 'string' },
          { name: 'miller', type: 'address' },
          { name: 'acidity', type: 'uint256' },
          { name: 'quality', type: 'uint8' },
          { name: 'certificationDate', type: 'uint256' },
          { name: 'certifier', type: 'address' },
          { name: 'acidityLocked', type: 'bool' },
          { name: 'status', type: 'uint8' },
          { name: 'createdAt', type: 'uint256' },
          { name: 'updatedAt', type: 'uint256' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '_batchId', type: 'uint256' }],
    name: 'getBatchStatus',
    outputs: [{ name: '', type: 'uint8' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '_batchId', type: 'uint256' }],
    name: 'getBatchQuality',
    outputs: [{ name: '', type: 'uint8' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '_batchId', type: 'uint256' }],
    name: 'getBatchAcidity',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '_batchId', type: 'uint256' }],
    name: 'markForSale',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getTotalBatches',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '_status', type: 'uint8' }],
    name: 'getStatusString',
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'pure',
    type: 'function',
  },
  {
    inputs: [{ name: '_quality', type: 'uint8' }],
    name: 'getQualityString',
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'pure',
    type: 'function',
  },
];

const OLIVE_CONTRACT_ADDRESS = '0xb09bCc172050fBd4562da8b229Cf3E45Dc3045A6';

interface OliveBatch {
  batchId: string;
  variety: string;
  region: string;
  harvestDate: string;
  harvestQuantity: string;
  harvester: string;
  pressDate: string;
  pressingMethod: string;
  miller: string;
  acidity: string;
  quality: number;
  certificationDate: string;
  certifier: string;
  acidityLocked: boolean;
  status: number;
  createdAt: string;
  updatedAt: string;
}

export const useOliveContract = (web3: Web3 | null, account: string | null, privateKey: string | null) => {
  const [contract, setContract] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (web3 && OLIVE_CONTRACT_ADDRESS) {
      try {
        const contractInstance = new web3.eth.Contract(
          OLIVE_CONTRACT_ABI as any,
          OLIVE_CONTRACT_ADDRESS
        );
        setContract(contractInstance);
        setError(null);
      } catch (err: any) {
        setError(err.message);
      }
    }
  }, [web3]);

  // Fonction utilitaire pour envoyer une transaction signée localement
  const sendSignedTransaction = async (method: any, ...args: any[]) => {
    if (!web3 || !account || !privateKey) {
      throw new Error('Web3, compte ou clé privée non disponible');
    }

    const data = method(...args).encodeABI();
    const gas = await method(...args).estimateGas({ from: account });
    
    const tx = {
      from: account,
      to: OLIVE_CONTRACT_ADDRESS,
      data,
      gas,
      gasPrice: '20000000000', // 20 Gwei
    };

    try {
      const signedTx = await web3.eth.accounts.signTransaction(tx, privateKey);
      return await web3.eth.sendSignedTransaction(signedTx.rawTransaction as string);
    } catch (err: any) {
      console.error('Erreur détaillée de transaction:', err);
      if (err.message.includes('revert')) {
        throw new Error(`La transaction a été rejetée par le contrat (Revert). Vérifiez que vous avez les droits nécessaires ou que le lot est dans le bon état.`);
      }
      throw err;
    }
  };

  const createBatch = async (variety: string, region: string, harvestDate: number, harvestQuantity: number) => {
    setIsLoading(true);
    try {
      const receipt = await sendSignedTransaction(contract.methods.createBatch, variety, region, harvestDate, harvestQuantity);
      setError(null);
      return receipt;
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la création du lot');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const recordPressing = async (batchId: number, pressingMethod: string, pressDate: number) => {
    setIsLoading(true);
    try {
      const receipt = await sendSignedTransaction(contract.methods.recordPressing, batchId, pressingMethod, pressDate);
      setError(null);
      return receipt;
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l\'enregistrement du pressage');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const certifyBatch = async (batchId: number, acidity: number) => {
    setIsLoading(true);
    try {
      const receipt = await sendSignedTransaction(contract.methods.certifyBatch, batchId, acidity);
      setError(null);
      return receipt;
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la certification');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getBatch = async (batchId: number): Promise<OliveBatch | null> => {
    if (!contract) return null;
    setIsLoading(true);
    try {
      const batch = await contract.methods.getBatch(batchId).call();
      setError(null);
      return batch;
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la récupération du lot');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const getQualityString = async (quality: number): Promise<string> => {
    if (!contract) return '';
    try {
      return await contract.methods.getQualityString(quality).call();
    } catch (err) {
      return '';
    }
  };

  const getStatusString = async (status: number): Promise<string> => {
    if (!contract) return '';
    try {
      return await contract.methods.getStatusString(status).call();
    } catch (err) {
      return '';
    }
  };

  const getTotalBatches = async (): Promise<number> => {
    if (!contract) return 0;
    try {
      const total = await contract.methods.getTotalBatches().call();
      return parseInt(total);
    } catch (err) {
      return 0;
    }
  };

  const markForSale = async (batchId: number) => {
    setIsLoading(true);
    try {
      const receipt = await sendSignedTransaction(contract.methods.markForSale, batchId);
      setError(null);
      return receipt;
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la mise en vente');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    contract,
    isLoading,
    error,
    createBatch,
    recordPressing,
    certifyBatch,
    getBatch,
    getQualityString,
    getStatusString,
    getTotalBatches,
    markForSale,
  };
};
