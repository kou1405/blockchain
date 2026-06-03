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

interface MillerInterfaceProps {
  contract: any;
  account: string | null;
}

export default function MillerInterface({ contract, account }: MillerInterfaceProps) {
  const { web3, privateKey } = useWeb3();
  const { recordPressing, isLoading: contractLoading, error: contractError } = useOliveContract(web3, account, privateKey);
  
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    batchId: '',
    pressingMethod: 'Pressage a froid',
    pressDate: new Date().toISOString().split('T')[0],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const batchId = parseInt(formData.batchId);
      const pressTimestamp = Math.floor(new Date(formData.pressDate).getTime() / 1000);

      if (isNaN(batchId) || batchId <= 0) {
        throw new Error('L\'ID du lot doit être un nombre positif');
      }

      const tx = await recordPressing(batchId, formData.pressingMethod, pressTimestamp);

      setSuccess(true);
      setFormData({
        batchId: '',
        pressingMethod: 'Pressage a froid',
        pressDate: new Date().toISOString().split('T')[0],
      });

      toast.success(`Pressage enregistré! Hash: ${tx.transactionHash?.substring(0, 10)}...`);
    } catch (err: any) {
      const errorMsg = err.message || 'Erreur lors de l\'enregistrement du pressage';
      setError(errorMsg);
      toast.error(errorMsg);
    }
  };

  return (
    <Card className="border-amber-200 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-amber-200">
        <CardTitle className="text-amber-900">Interface Moulinier</CardTitle>
        <CardDescription className="text-amber-700">
          Enregistrez le pressage des olives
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
              <p className="text-xs text-gray-500">Identifiant du lot créé par l'agriculteur</p>
            </div>

            {/* Méthode de pressage */}
            <div className="space-y-2">
              <Label htmlFor="pressingMethod" className="text-amber-900">
                Méthode de pressage
              </Label>
              <Input
                id="pressingMethod"
                name="pressingMethod"
                value={formData.pressingMethod}
                onChange={handleInputChange}
                placeholder="Ex: Pressage a froid"
                className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
              />
              <p className="text-xs text-gray-500">Exemple: Pressage a froid, Pressage traditionnel</p>
            </div>

            {/* Date du pressage */}
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="pressDate" className="text-amber-900">
                Date du pressage
              </Label>
              <Input
                id="pressDate"
                name="pressDate"
                type="date"
                value={formData.pressDate}
                onChange={handleInputChange}
                className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
              />
            </div>
          </div>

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
                Pressage enregistré! Statut: Pressé au moulin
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
                Enregistrement en cours...
              </>
            ) : (
              'Enregistrer le pressage'
            )}
          </Button>
        </form>

        {/* Informations supplémentaires */}
        <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <h4 className="font-semibold text-amber-900 mb-2">Étape suivante</h4>
          <p className="text-sm text-amber-800">
            Après le pressage, le laboratoire agréé enregistrera le taux d'acidité pour la certification.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
