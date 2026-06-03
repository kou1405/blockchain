import { useState } from 'react';
import { useWeb3 } from '@/hooks/useWeb3';
import { useOliveContract } from '@/hooks/useOliveContract';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Search, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface ConsumerInterfaceProps {
  contract: any;
}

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

const QUALITY_COLORS = ['bg-green-100 text-green-800', 'bg-blue-100 text-blue-800', 'bg-orange-100 text-orange-800'];

export default function ConsumerInterface({ contract }: ConsumerInterfaceProps) {
  const { web3, account, privateKey } = useWeb3();
  const { getBatch, getStatusString, getQualityString } = useOliveContract(web3, account, privateKey);
  
  const [batchId, setBatchId] = useState('');
  const [batch, setBatch] = useState<OliveBatch | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusString, setStatusString] = useState('');
  const [qualityString, setQualityString] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setBatch(null);
    setStatusString('');
    setQualityString('');

    try {
      const id = parseInt(batchId);
      if (isNaN(id) || id <= 0) {
        throw new Error('Veuillez entrer un ID de lot valide');
      }

      const result = await getBatch(id);
      if (!result) throw new Error('Lot non trouvé');
      
      const status = await getStatusString(result.status);
      const quality = await getQualityString(result.quality);

      setBatch(result);
      setStatusString(status);
      setQualityString(quality);
      toast.success('Lot trouvé!');
    } catch (err: any) {
      const errorMsg = err.message || 'Erreur lors de la recherche';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(parseInt(timestamp) * 1000);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.slice(-4)}`;
  };

  const getAcidityPercentage = (acidity: string) => {
    return (parseInt(acidity) / 1000).toFixed(2);
  };

  return (
    <div className="space-y-6">
      {/* Formulaire de recherche */}
      <Card className="border-amber-200 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-amber-200">
          <CardTitle className="text-amber-900">Consultation Publique</CardTitle>
          <CardDescription className="text-amber-700">
            Consultez l'historique complet d'un lot d'olives
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="batchId" className="text-amber-900">
                ID du lot
              </Label>
              <div className="flex gap-2">
                <Input
                  id="batchId"
                  type="number"
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
                  placeholder="Entrez l'ID du lot (ex: 1)"
                  min="1"
                  className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-amber-700 hover:bg-amber-800 text-white px-6"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {error && (
              <Alert variant="destructive" className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-red-800">{error}</AlertDescription>
              </Alert>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Résultats */}
      {batch && (
        <div className="space-y-4">
          {/* Informations générales */}
          <Card className="border-amber-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-amber-900">Lot #{batch.batchId}</CardTitle>
                  <CardDescription className="text-amber-700">
                    {batch.variety} - {batch.region}
                  </CardDescription>
                </div>
                <Badge className={`${QUALITY_COLORS[batch.quality]} border-0`}>
                  {qualityString}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Statut et qualité */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-gray-600 mb-1">Statut actuel</p>
                  <p className="text-lg font-bold text-blue-900">{statusString}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-gray-600 mb-1">Taux d'acidité</p>
                  <p className="text-lg font-bold text-green-900">
                    {getAcidityPercentage(batch.acidity)}%
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    {batch.acidityLocked ? '🔒 Verrouillé (immuable)' : '🔓 Non verrouillé'}
                  </p>
                </div>
              </div>

              {/* Étapes de traçabilité */}
              <div className="space-y-4">
                <h3 className="font-semibold text-amber-900">Historique de traçabilité</h3>

                {/* Récolte */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold">
                      ✓
                    </div>
                    <div className="w-0.5 h-16 bg-green-300 my-2"></div>
                  </div>
                  <div className="pb-8">
                    <h4 className="font-semibold text-amber-900">Récolte</h4>
                    <p className="text-sm text-gray-600">
                      Variété: <strong>{batch.variety}</strong>
                    </p>
                    <p className="text-sm text-gray-600">
                      Région: <strong>{batch.region}</strong>
                    </p>
                    <p className="text-sm text-gray-600">
                      Quantité: <strong>{batch.harvestQuantity} kg</strong>
                    </p>
                    <p className="text-sm text-gray-600">
                      Date: <strong>{formatDate(batch.harvestDate)}</strong>
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Agriculteur: {batch.harvester ? formatAddress(batch.harvester) : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Pressage */}
                {batch.pressDate !== '0' && (
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">
                        ✓
                      </div>
                      <div className="w-0.5 h-16 bg-blue-300 my-2"></div>
                    </div>
                    <div className="pb-8">
                      <h4 className="font-semibold text-amber-900">Pressage au moulin</h4>
                      <p className="text-sm text-gray-600">
                        Méthode: <strong>{batch.pressingMethod}</strong>
                      </p>
                      <p className="text-sm text-gray-600">
                        Date: <strong>{formatDate(batch.pressDate)}</strong>
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Moulinier: {batch.miller ? formatAddress(batch.miller) : 'N/A'}
                      </p>
                    </div>
                  </div>
                )}

                {/* Certification */}
                {batch.certificationDate !== '0' && (
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-sm font-bold">
                        ✓
                      </div>
                      <div className="w-0.5 h-16 bg-purple-300 my-2"></div>
                    </div>
                    <div className="pb-8">
                      <h4 className="font-semibold text-amber-900">Certification</h4>
                      <p className="text-sm text-gray-600">
                        Classification: <strong>{qualityString}</strong>
                      </p>
                      <p className="text-sm text-gray-600">
                        Acidité: <strong>{getAcidityPercentage(batch.acidity)}%</strong>
                      </p>
                      <p className="text-sm text-gray-600">
                        Date: <strong>{formatDate(batch.certificationDate)}</strong>
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Laboratoire: {batch.certifier ? formatAddress(batch.certifier) : 'N/A'}
                      </p>
                    </div>
                  </div>
                )}

                {/* Mise en vente */}
                {Number(batch.status) === 3 && (
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white text-sm font-bold">
                        ✓
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-900">Mis en vente</h4>
                      <p className="text-sm text-gray-600">
                        Le lot est maintenant disponible à la vente
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Informations de transparence */}
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h4 className="font-semibold text-amber-900 mb-2">🔗 Transparence Blockchain</h4>
                <p className="text-sm text-amber-800 mb-3">
                  Toutes les données de ce lot sont enregistrées de manière immuable sur la blockchain Ethereum.
                </p>
                <div className="space-y-1 text-xs text-amber-700 font-mono">
                  <p>Créé: {new Date(parseInt(batch.createdAt) * 1000).toLocaleString('fr-FR')}</p>
                  <p>Mis à jour: {new Date(parseInt(batch.updatedAt) * 1000).toLocaleString('fr-FR')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
