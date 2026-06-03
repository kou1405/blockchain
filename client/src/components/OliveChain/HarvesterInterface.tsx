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

interface HarvesterInterfaceProps {
  contract: any;
  account: string | null;
}

export default function HarvesterInterface({ contract, account }: HarvesterInterfaceProps) {
  const { web3, privateKey } = useWeb3();
  const { createBatch, isLoading: contractLoading, error: contractError } = useOliveContract(web3, account, privateKey);
  
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    variety: 'Oueslati',
    region: 'Kairouan',
    harvestDate: new Date().toISOString().split('T')[0],
    harvestQuantity: '1000',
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
      const harvestTimestamp = Math.floor(new Date(formData.harvestDate).getTime() / 1000);
      const quantity = parseInt(formData.harvestQuantity);

      if (isNaN(quantity) || quantity <= 0) {
        throw new Error('La quantité doit être un nombre positif');
      }

      const tx = await createBatch(
        formData.variety,
        formData.region,
        harvestTimestamp,
        quantity
      );

      setSuccess(true);
      setFormData({
        variety: 'Oueslati',
        region: 'Kairouan',
        harvestDate: new Date().toISOString().split('T')[0],
        harvestQuantity: '1000',
      });

      toast.success(`Lot créé avec succès! Hash: ${tx.transactionHash?.substring(0, 10)}...`);
    } catch (err: any) {
      const errorMsg = err.message || 'Erreur lors de la création du lot';
      setError(errorMsg);
      toast.error(errorMsg);
    }
  };

  return (
    <Card className="border-amber-200 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200">
        <CardTitle className="text-amber-900">Interface Agriculteur</CardTitle>
        <CardDescription className="text-amber-700">
          Enregistrez une nouvelle récolte d'olives
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Variété */}
            <div className="space-y-2">
              <Label htmlFor="variety" className="text-amber-900">
                Variété d'olive
              </Label>
              <Input
                id="variety"
                name="variety"
                value={formData.variety}
                onChange={handleInputChange}
                placeholder="Ex: Oueslati"
                className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
              />
              <p className="text-xs text-gray-500">Exemple: Oueslati, Chemlali, Koroneiki</p>
            </div>

            {/* Région */}
            <div className="space-y-2">
              <Label htmlFor="region" className="text-amber-900">
                Région de récolte
              </Label>
              <Input
                id="region"
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                placeholder="Ex: Kairouan"
                className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
              />
              <p className="text-xs text-gray-500">Exemple: Kairouan, Sfax, Sousse</p>
            </div>

            {/* Date de récolte */}
            <div className="space-y-2">
              <Label htmlFor="harvestDate" className="text-amber-900">
                Date de récolte
              </Label>
              <Input
                id="harvestDate"
                name="harvestDate"
                type="date"
                value={formData.harvestDate}
                onChange={handleInputChange}
                className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
              />
            </div>

            {/* Quantité */}
            <div className="space-y-2">
              <Label htmlFor="harvestQuantity" className="text-amber-900">
                Quantité (kg)
              </Label>
              <Input
                id="harvestQuantity"
                name="harvestQuantity"
                type="number"
                value={formData.harvestQuantity}
                onChange={handleInputChange}
                placeholder="1000"
                min="1"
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
                Lot créé avec succès! Statut: Récolté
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
                Création en cours...
              </>
            ) : (
              'Créer le lot'
            )}
          </Button>
        </form>

        {/* Informations supplémentaires */}
        <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <h4 className="font-semibold text-amber-900 mb-2">Processus de traçabilité</h4>
          <ol className="text-sm text-amber-800 space-y-1 list-decimal list-inside">
            <li>Vous créez un lot d'olives (statut: Récolté)</li>
            <li>Le moulinier enregistre le pressage</li>
            <li>Le laboratoire certifie le taux d'acidité</li>
            <li>Le lot est mis en vente</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}
