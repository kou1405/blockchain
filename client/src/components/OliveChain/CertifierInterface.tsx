import { useState } from 'react';
import { useWeb3 } from '@/hooks/useWeb3';
import { useOliveContract } from '@/hooks/useOliveContract';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface CertifierInterfaceProps {
  contract: any;
  account: string | null;
}

export default function CertifierInterface({ contract, account }: CertifierInterfaceProps) {
  const { web3, privateKey } = useWeb3();
  const { certifyBatch, isLoading: contractLoading, error: contractError } = useOliveContract(web3, account, privateKey);
  
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quality, setQuality] = useState<string>('');
  const [formData, setFormData] = useState({
    batchId: '',
    acidity: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Calculer la qualité en fonction de l'acidité
    if (name === 'acidity' && value) {
      const acidityValue = parseInt(value);
      if (acidityValue <= 800) {
        setQuality('Extra Vierge');
      } else if (acidityValue <= 2000) {
        setQuality('Vierge');
      } else {
        setQuality('Lampante');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const batchId = parseInt(formData.batchId);
      const acidity = parseInt(formData.acidity);

      if (isNaN(batchId) || batchId <= 0) {
        throw new Error('L\'ID du lot doit être un nombre positif');
      }

      if (isNaN(acidity) || acidity < 0 || acidity > 10000) {
        throw new Error('L\'acidité doit être entre 0 et 10000 (0-10%)');
      }

      const tx = await certifyBatch(batchId, acidity);

      setSuccess(true);
      setFormData({
        batchId: '',
        acidity: '',
      });
      setQuality('');

      toast.success(`Certification réussie! Hash: ${tx.transactionHash?.substring(0, 10)}...`);
    } catch (err: any) {
      const errorMsg = err.message || 'Erreur lors de la certification';
      setError(errorMsg);
      toast.error(errorMsg);
    }
  };

  return (
    <Card className="border-amber-200 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-amber-200">
        <CardTitle className="text-amber-900">Interface Laboratoire</CardTitle>
        <CardDescription className="text-amber-700">
          Certifiez le taux d'acidité (immuable)
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ID du lot */}
            <div className="space-y-2">
              <Label htmlFor="batchId" className="text-amber-900">
                ID du lot
              </Label>
              <Input
                id="batchId"
                name="batchId"
                type="number"
                value={formData.batchId}
                onChange={handleInputChange}
                placeholder="Ex: 1"
                min="1"
                className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
              />
              <p className="text-xs text-gray-500">Identifiant du lot à certifier</p>
            </div>

            {/* Taux d'acidité */}
            <div className="space-y-2">
              <Label htmlFor="acidity" className="text-amber-900">
                Taux d'acidité (en millièmes)
              </Label>
              <Input
                id="acidity"
                name="acidity"
                type="number"
                value={formData.acidity}
                onChange={handleInputChange}
                placeholder="Ex: 500 (= 0.5%)"
                min="0"
                max="10000"
                className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
              />
              <p className="text-xs text-gray-500">Format: 500 = 0.5%, 1500 = 1.5%, etc.</p>
            </div>
          </div>

          {/* Classification de qualité */}
          {quality && (
            <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Classification automatique</p>
              <p className="text-lg font-bold text-blue-900">{quality}</p>
              {quality === 'Extra Vierge' && (
                <p className="text-xs text-blue-700 mt-1">Acidité ≤ 0.8% - Qualité supérieure</p>
              )}
              {quality === 'Vierge' && (
                <p className="text-xs text-blue-700 mt-1">Acidité ≤ 2% - Qualité fine</p>
              )}
              {quality === 'Lampante' && (
                <p className="text-xs text-blue-700 mt-1">Acidité {'>'} 2% - Qualité courante</p>
              )}
            </div>
          )}

          {/* Messages */}
          {(error || contractError) && (
            <Alert variant="destructive" className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-red-800">{error || contractError}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-700" />
              <AlertDescription className="text-green-800">
                Certification réussie! Taux d'acidité verrouillé (immuable)
              </AlertDescription>
            </Alert>
          )}

          {/* Bouton de soumission */}
          <Button
            type="submit"
            disabled={contractLoading}
            className="w-full bg-amber-700 hover:bg-amber-800 text-white font-semibold py-2 h-10"
          >
            {contractLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Certification en cours...
              </>
            ) : (
              'Certifier le lot'
            )}
          </Button>
        </form>

        {/* Informations supplémentaires */}
        <div className="mt-8 space-y-4">
          <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
            <h4 className="font-semibold text-amber-900 mb-2">Classification de qualité</h4>
            <ul className="text-sm text-amber-800 space-y-1">
              <li>🏆 <strong>Extra Vierge</strong>: Acidité ≤ 0.8%</li>
              <li>⭐ <strong>Vierge</strong>: Acidité ≤ 2%</li>
              <li>📦 <strong>Lampante</strong>: Acidité {'>'} 2%</li>
            </ul>
          </div>

          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h4 className="font-semibold text-red-900 mb-2">⚠️ Immuabilité</h4>
            <p className="text-sm text-red-800">
              Une fois le taux d'acidité certifié, il ne peut jamais être modifié. Cette donnée est verrouillée sur la blockchain.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
