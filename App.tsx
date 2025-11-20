import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Settings, 
  BarChart3, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Menu, 
  X, 
  Search, 
  Bell, 
  Plus,
  FileText,
  ChevronDown,
  MoreHorizontal,
  DollarSign,
  Briefcase,
  Printer,
  Download,
  CheckCircle,
  Trash2,
  Edit
} from 'lucide-react';

// --- Données Simulées (Mock Data) ---

const STATS = {
  chiffreAffaires: 79862.68,
  achats: 36462.70,
  marge: 43399.98,
  depenses: 300.00,
  nbVentes: 12,
  nbClients: 4,
  panierMoyen: 7880.27,
  reglements: 350.00,
  especes: 200.00,
  cheques: 150.00
};

const DOCUMENTS_DATA = [
  { id: 'FC-2023-001', type: 'Facture', client: 'Tech Solutions SARL', date: '2023-10-25', montant: 12500.00, statut: 'Payé', articles: 4 },
  { id: 'DV-2023-089', type: 'Devis', client: 'M. Idrissi', date: '2023-10-25', montant: 450.00, statut: 'En attente', articles: 1 },
  { id: 'BL-2023-102', type: 'Bon de Livraison', client: 'Acme Corp', date: '2023-10-24', montant: 3200.50, statut: 'Livré', articles: 8 },
  { id: 'DV-2023-088', type: 'Devis', client: 'Mme. Benali', date: '2023-10-24', montant: 890.00, statut: 'Refusé', articles: 2 },
  { id: 'FC-2023-002', type: 'Facture', client: 'Global Trading', date: '2023-10-23', montant: 15000.00, statut: 'Payé', articles: 12 },
  { id: 'BL-2023-101', type: 'Bon de Livraison', client: 'Tech Solutions SARL', date: '2023-10-22', montant: 12500.00, statut: 'Livré', articles: 4 },
];

const STOCKS_ITEMS = [
  { id: 1, nom: 'Casque Sans Fil', sku: 'WH-001', stock: 45, prix: 120.00, categorie: 'Électronique', statut: 'En Stock' },
  { id: 2, nom: 'Chaise Ergonomique', sku: 'EC-202', stock: 12, prix: 250.00, categorie: 'Mobilier', statut: 'Stock Faible' },
  { id: 3, nom: 'Clavier Mécanique', sku: 'MK-105', stock: 8, prix: 85.00, categorie: 'Électronique', statut: 'Stock Faible' },
  { id: 4, nom: 'Hub USB-C', sku: 'UH-009', stock: 120, prix: 35.00, categorie: 'Accessoires', statut: 'En Stock' },
  { id: 5, nom: 'Support Écran', sku: 'MS-55', stock: 0, prix: 45.00, categorie: 'Mobilier', statut: 'Rupture' },
  { id: 6, nom: 'Souris Gamer', sku: 'GM-002', stock: 25, prix: 150.00, categorie: 'Électronique', statut: 'En Stock' },
  { id: 7, nom: 'Bureau Assis-Debout', sku: 'DK-99', stock: 5, prix: 3500.00, categorie: 'Mobilier', statut: 'Stock Faible' },
  { id: 8, nom: 'Webcam HD', sku: 'WC-720', stock: 30, prix: 299.00, categorie: 'Électronique', statut: 'En Stock' },
  { id: 9, nom: 'DIFERIE EN 1L', sku: 'DIF-001', stock: 100, prix: 200.00, categorie: 'Agriculture', statut: 'En Stock' },
  { id: 10, nom: 'METRINE 25-1L', sku: 'MET-025', stock: 50, prix: 195.00, categorie: 'Agriculture', statut: 'En Stock' },
  { id: 11, nom: 'CALBIT EN 5L', sku: 'CAL-005', stock: 200, prix: 130.00, categorie: 'Agriculture', statut: 'En Stock' }
];

const CLIENTS_DATA = [
  { name: 'STE FEED WAY MAROC SARL AU', address: 'RIYAD WISLAN 01 MEKNES\n14200 SIDI SLIMANE', ice: '002233452000047', code: 'FEEDWAY' },
  { name: 'Tech Solutions SARL', address: '123 Bd Zerktouni, Casablanca', ice: '001122334455667', code: 'TECHS' },
  { name: 'Global Trading', address: 'Zone Industrielle Gzenaya, Tanger', ice: '998877665544332', code: 'GLOBAL' },
  { name: 'Acme Corp', address: '45 Avenue Hassan II, Rabat', ice: '445566778899001', code: 'ACME' },
  { name: 'M. Idrissi', address: 'Quartier Agdal, Rabat', ice: 'Particulier', code: 'IDRISSI' },
  { name: 'Mme. Benali', address: 'Hay Riad, Rabat', ice: 'Particulier', code: 'BENALI' }
];

// --- Helper: Number to French Words ---

function numberToFrench(num: number) {
  if (num === 0) return "zéro";
  
  const units = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
  const teens = ["dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
  const tens = ["", "dix", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante-dix", "quatre-vingt", "quatre-vingt-dix"];

  const convertGroup = (n: number): string => {
    if (n === 0) return "";
    else if (n < 10) return units[n];
    else if (n < 20) return teens[n - 10];
    else if (n < 100) {
      let tenDigit = Math.floor(n / 10);
      let unitDigit = n % 10;
      
      if (tenDigit === 7 || tenDigit === 9) {
        tenDigit -= 1;
        unitDigit += 10;
      }
      
      let str = tens[tenDigit];
      
      if (n === 71 || n === 91 || (unitDigit === 1 && tenDigit !== 8)) {
        str += " et ";
      } else if (unitDigit > 0) {
        str += "-";
      }
      
      if (unitDigit >= 10) str += teens[unitDigit - 10];
      else if (unitDigit > 0) str += units[unitDigit];
      
      if (n === 80) str += "s"; // quatre-vingts
      
      return str;
    } else {
      let hundredDigit = Math.floor(n / 100);
      let rest = n % 100;
      let str = (hundredDigit === 1 ? "cent" : units[hundredDigit] + " cent");
      if (hundredDigit > 1 && rest === 0) str += "s"; // deux cents
      if (rest > 0) str += " " + convertGroup(rest);
      return str;
    }
  };

  let wholePart = Math.floor(num);
  let decimalPart = Math.round((num - wholePart) * 100);
  
  let str = "";
  
  if (wholePart >= 1000) {
    let thousands = Math.floor(wholePart / 1000);
    wholePart %= 1000;
    if (thousands === 1) str += "mille";
    else str += convertGroup(thousands) + " mille";
    if (wholePart > 0) str += " ";
  }
  
  if (wholePart > 0) {
    str += convertGroup(wholePart);
  } else if (str === "") {
      str += "zéro";
  }

  str += " dirhams";

  if (decimalPart > 0) {
      str += " et " + convertGroup(decimalPart) + " centime" + (decimalPart > 1 ? "s" : "");
  } else {
      str += " et zéro centime";
  }

  return str.charAt(0).toUpperCase() + str.slice(1);
}

// --- Components ---

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
  collapsed: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, onClick, collapsed }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 transition-colors duration-200 relative
      ${active 
        ? 'text-yellow-400 bg-slate-800 border-r-4 border-yellow-400' 
        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
      }`}
  >
    <Icon size={20} />
    {!collapsed && <span className="font-medium text-sm">{label}</span>}
  </button>
);

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  trend?: 'up' | 'down';
  trendValue?: string;
  colorClass: string;
  iconBg: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, trendValue, colorClass, iconBg }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${iconBg} ${colorClass}`}>
        <Icon size={20} />
      </div>
    </div>
    {trend && (
      <div className={`flex items-center text-xs font-medium ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
        {trend === 'up' ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
        <span>{trendValue} vs mois dernier</span>
      </div>
    )}
  </div>
);

const StatusBadge = ({ status }: { status: string }) => {
  let styles = 'bg-slate-100 text-slate-600';
  if (['Payé', 'Livré', 'Validé', 'En Stock'].includes(status)) styles = 'bg-green-50 text-green-700 border border-green-100';
  if (['En attente', 'Stock Faible'].includes(status)) styles = 'bg-amber-50 text-amber-700 border border-amber-100';
  if (['Annulé', 'Refusé', 'Rupture'].includes(status)) styles = 'bg-red-50 text-red-700 border border-red-100';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles}`}>
      {status}
    </span>
  );
};

// --- View Components ---

const DashboardView = () => (
  <div className="space-y-6 animate-fade-in">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        title="Chiffre d'Affaires" 
        value={`${STATS.chiffreAffaires.toLocaleString()} DH`} 
        icon={ShoppingCart} 
        trend="up" 
        trendValue="12.5%" 
        colorClass="text-yellow-600" 
        iconBg="bg-yellow-50"
      />
      <StatCard 
        title="Total Achats" 
        value={`${STATS.achats.toLocaleString()} DH`} 
        icon={Package} 
        trend="down" 
        trendValue="2.1%" 
        colorClass="text-blue-600" 
        iconBg="bg-blue-50"
      />
      <StatCard 
        title="Marge Brute" 
        value={`${STATS.marge.toLocaleString()} DH`} 
        icon={BarChart3} 
        trend="up" 
        trendValue="8.4%" 
        colorClass="text-green-600" 
        iconBg="bg-green-50"
      />
      <StatCard 
        title="Dépenses" 
        value={`${STATS.depenses.toLocaleString()} DH`} 
        icon={Wallet} 
        trend="up" 
        trendValue="1.2%" 
        colorClass="text-red-600" 
        iconBg="bg-red-50"
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 text-lg">Indicateurs Clés</h3>
            <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={20} /></button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-500 text-sm">Nombre de Ventes</span>
                    <Package size={16} className="text-slate-400" />
                </div>
                <div className="text-xl font-bold text-slate-800">{STATS.nbVentes}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-500 text-sm">Clients Actifs</span>
                    <Users size={16} className="text-slate-400" />
                </div>
                <div className="text-xl font-bold text-slate-800">{STATS.nbClients}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg sm:col-span-2">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-500 text-sm">Panier Moyen (AOV)</span>
                    <BarChart3 size={16} className="text-slate-400" />
                </div>
                <div className="text-xl font-bold text-slate-800">{STATS.panierMoyen.toLocaleString()} DH</div>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col">
        <h3 className="font-bold text-slate-800 text-lg mb-6">Répartition par Catégorie</h3>
        <div className="flex-1 flex items-center justify-center relative">
            <div className="w-48 h-48 rounded-full border-[32px] border-yellow-400 border-r-yellow-200 border-b-slate-800 box-border relative shadow-inner"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-800">82%</span>
                <span className="text-xs text-slate-500">Efficacité</span>
            </div>
        </div>
      </div>
    </div>
  </div>
);

const InventoryView = () => (
  <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-800">Gestion de Stock</h2>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-800 transition-colors">
            <Plus size={16} />
            Nouveau Produit
        </button>
    </div>
    <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                <tr>
                    <th className="px-6 py-4">Produit</th>
                    <th className="px-6 py-4">SKU</th>
                    <th className="px-6 py-4">Catégorie</th>
                    <th className="px-6 py-4 text-right">Stock</th>
                    <th className="px-6 py-4 text-right">Prix Unitaire</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {STOCKS_ITEMS.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-800">{item.nom}</td>
                        <td className="px-6 py-4 text-slate-500">{item.sku}</td>
                        <td className="px-6 py-4 text-slate-500">
                            <span className="inline-block bg-slate-100 px-2 py-1 rounded text-xs font-medium">{item.categorie}</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono">{item.stock}</td>
                        <td className="px-6 py-4 text-right font-mono">{item.prix.toFixed(2)} DH</td>
                        <td className="px-6 py-4"><StatusBadge status={item.statut} /></td>
                        <td className="px-6 py-4 text-right">
                            <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={18} /></button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  </div>
);

// --- Modale Nouvelle Vente / Document ---

interface NewDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: string;
  initialData?: any;
}

const NewDocumentModal: React.FC<NewDocumentModalProps> = ({ isOpen, onClose, initialType = 'Vente', initialData = null }) => {
  if (!isOpen) return null;

  const [currentType, setCurrentType] = useState(initialType);
  const [lines, setLines] = useState<any[]>([]);
  const [activeSearchIndex, setActiveSearchIndex] = useState<number | null>(null);
  const [selectedClient, setSelectedClient] = useState(CLIENTS_DATA[0]);
  const [documentDate, setDocumentDate] = useState(new Date().toISOString().split('T')[0]);
  const [docNumber, setDocNumber] = useState('BL00006143');

  useEffect(() => {
    if (initialData) {
      // Editing / Viewing existing document
      setCurrentType(initialData.type);
      setDocNumber(initialData.id);
      setDocumentDate(initialData.date);
      
      // Find matching client or default
      const matchedClient = CLIENTS_DATA.find(c => c.name === initialData.client) || 
                           { name: initialData.client, address: 'Adresse inconnue', ice: 'N/A', code: 'AUTO' };
      setSelectedClient(matchedClient);

      // Since Mock Data doesn't have lines, we construct a single line with the total
      setLines([
        { 
          id: Date.now(), 
          article: 'IMP-001', 
          description: 'Détails de la commande (Importé)', 
          qty: 1, 
          price: initialData.montant, 
          total: initialData.montant 
        }
      ]);
    } else {
      // Creating New Document
      setCurrentType(initialType === 'Vente' ? 'Facture' : initialType);
      setDocNumber('BL' + Math.floor(Math.random() * 10000));
      setDocumentDate(new Date().toISOString().split('T')[0]);
      setSelectedClient(CLIENTS_DATA[0]);
      setLines([
        { id: Date.now(), article: '', description: '', qty: 1, price: 0, total: 0 }
      ]);
    }
  }, [isOpen, initialData, initialType]);

  // Calculations
  const subTotal = lines.reduce((acc, line) => acc + (line.qty * line.price), 0);
  const tva = 0;
  const totalTTC = subTotal + tva;
  
  // Dynamic Text
  const totalInWords = numberToFrench(totalTTC);

  const addLine = () => {
    setLines([...lines, { id: Date.now(), article: '', description: '', qty: 1, price: 0, total: 0 }]);
  };

  const removeLine = (id: number) => {
    if (lines.length > 1) {
        setLines(lines.filter(l => l.id !== id));
    }
  };

  const updateLine = (index: number, field: string, value: any) => {
    const newLines = [...lines];
    newLines[index][field] = value;
    if (field === 'qty' || field === 'price') {
        newLines[index].total = newLines[index].qty * newLines[index].price;
    }
    setLines(newLines);
  };

  const selectProduct = (index: number, product: any) => {
      const newLines = [...lines];
      newLines[index].article = product.sku;
      newLines[index].description = product.nom;
      newLines[index].price = product.prix;
      newLines[index].total = newLines[index].qty * product.prix;
      setLines(newLines);
      setActiveSearchIndex(null);
  };

  const handleClientChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const client = CLIENTS_DATA.find(c => c.name === e.target.value);
    if (client) setSelectedClient(client);
  };

  const handlePrint = () => {
    if (window.confirm('Are you sure you want to print this document?')) {
      const originalTitle = document.title;
      document.title = `${currentType} - ${docNumber}`;
      window.print();
      setTimeout(() => {
        document.title = originalTitle;
      }, 1000);
    }
  };

  const handleDownload = () => {
    if (window.confirm("To save this document as a PDF, please select 'Save as PDF' in the destination field of the print dialog. Do you want to proceed?")) {
      const originalTitle = document.title;
      document.title = `${currentType} - ${docNumber}`;
      window.print();
      setTimeout(() => {
        document.title = originalTitle;
      }, 1000);
    }
  };

  return (
    <div id="modal-overlay" className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in backdrop-blur-sm print:p-0 print:bg-white print:static print:block print:animate-none">
      
      <style>
        {`
          @media print {
            @page { margin: 0; size: auto; }
            
            html, body {
              height: 100%;
              margin: 0 !important;
              padding: 0 !important;
              overflow: auto !important;
              background: white !important;
            }

            /* Hide everything by default */
            body * {
              visibility: hidden;
            }

            /* Show the printable paper and its children */
            #printable-paper, #printable-paper * {
              visibility: visible;
            }

            /* Position the paper absolutely at the top left */
            #printable-paper {
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              margin: 0 !important;
              padding: 20px !important;
              background: white !important;
              z-index: 99999 !important;
              box-shadow: none !important;
            }
            
            /* Reset all container styles to prevent clipping */
            #root, #modal-overlay, #modal-content-wrapper, main, div {
              position: static !important;
              overflow: visible !important;
              transform: none !important;
              animation: none !important;
              transition: none !important;
              box-shadow: none !important;
              border: none !important;
              width: auto !important;
              height: auto !important;
            }

            /* Specifically hide UI elements that shouldn't appear */
            #modal-toolbar, .print\\:hidden {
              display: none !important;
            }
            
            /* Ensure input fields look like text */
            input, select, textarea {
              border: none !important;
              background: transparent !important;
              -webkit-appearance: none !important;
              appearance: none !important;
              padding: 0 !important;
              margin: 0 !important;
            }
            
            /* Force background colors (important for the headers and total box) */
            * {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
          }
        `}
      </style>

      <div id="modal-content-wrapper" className="bg-gray-100 w-full h-full max-w-6xl flex flex-col rounded-xl overflow-hidden shadow-2xl print:shadow-none print:bg-white print:rounded-none">
        
        {/* Toolbar - Hidden on Print */}
        <div id="modal-toolbar" className="bg-slate-900 text-white px-6 py-3 flex justify-between items-center shrink-0 print:hidden">
            <div className="flex items-center gap-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <FileText size={20} className="text-yellow-400" /> 
                    Éditeur <span className="opacity-50 text-sm font-normal ml-2">#{docNumber}</span>
                </h3>
                <div className="h-6 w-px bg-slate-700"></div>
                <select 
                    className="bg-slate-800 border border-slate-700 text-sm rounded px-3 py-1.5 focus:ring-1 focus:ring-yellow-400 text-white font-medium cursor-pointer hover:bg-slate-700 transition-colors"
                    value={currentType}
                    onChange={(e) => setCurrentType(e.target.value)}
                >
                    <option value="Facture">Facture</option>
                    <option value="Devis">Devis</option>
                    <option value="Bon de Livraison">Bon de Livraison</option>
                </select>
            </div>
            <div className="flex items-center gap-3">
                <button 
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-sm transition-colors border border-slate-700 cursor-pointer"
                  title="Imprimer le document"
                  type="button"
                >
                    <Printer size={16} /> Imprimer
                </button>
                <button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-sm transition-colors border border-slate-700 group relative cursor-pointer"
                  title="Télécharger en PDF"
                  type="button"
                >
                    <Download size={16} /> Télécharger (PDF)
                </button>
                <button 
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold rounded text-sm transition-colors shadow-lg shadow-yellow-900/20 cursor-pointer" 
                  onClick={onClose}
                  type="button"
                >
                    <CheckCircle size={16} /> Enregistrer
                </button>
                <div className="w-px h-6 bg-slate-700 mx-1"></div>
                <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer" type="button">
                    <X size={20} />
                </button>
            </div>
        </div>

        {/* Paper Preview Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center bg-gray-200 custom-scrollbar print:p-0 print:bg-white print:overflow-visible">
            
            <div id="printable-paper" className="bg-white w-full max-w-[210mm] min-h-[297mm] shadow-xl p-12 flex flex-col text-slate-800 relative print:shadow-none print:max-w-none print:w-full">
                
                {/* --- Header --- */}
                <div className="flex flex-col md:flex-row justify-between mb-8 gap-8">
                    <div className="flex-1 space-y-1 text-sm">
                        <h1 className="text-2xl font-bold text-slate-900 uppercase mb-2 tracking-tight">CROP Protection <span className="text-xs font-normal normal-case block text-slate-500">SARL AU</span></h1>
                        <p className="font-medium">N 83-Lot Cosunab</p>
                        <p>14200 SIDI SLIMANE</p>
                        <div className="mt-3 space-y-0.5 text-xs text-slate-600">
                            <p>Tél: 05 37 50 36 01</p>
                            <p>Tél portable: 06 61 49 92 22</p>
                            <p>Email: crop-protection@gmail.com</p>
                            <p className="pt-2">ICE: <span className="font-mono font-bold">001905644000001</span></p>
                            <p>IF: 20765316 | TP: 20765316 | CNSS: 5468906</p>
                        </div>
                    </div>

                    <div className="flex-1 md:max-w-xs">
                        <div className="border-2 border-slate-200 rounded-lg p-4 bg-slate-50/50 h-full print:border-slate-300">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Client</label>
                            <select 
                                className="w-full bg-transparent font-bold text-lg border-none p-0 focus:ring-0 text-slate-900 mb-2 cursor-pointer print:appearance-none"
                                onChange={handleClientChange}
                                value={selectedClient.name}
                            >
                                {CLIENTS_DATA.map(c => <option key={c.code} value={c.name}>{c.name}</option>)}
                            </select>
                            <div className="text-sm text-slate-600 whitespace-pre-line mb-2">
                                {selectedClient.address}
                            </div>
                            <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 mt-2">
                                N° ICE: <span className="font-mono">{selectedClient.ice}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- Details Strip --- */}
                <div className="mb-8">
                    <div className="border-y-2 border-slate-200 bg-slate-50 py-3 px-4 grid grid-cols-2 md:grid-cols-5 gap-4 text-sm print:bg-transparent print:border-slate-300">
                        <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">Numéro</span>
                            <input 
                                type="text" 
                                value={docNumber}
                                onChange={(e) => setDocNumber(e.target.value)}
                                className="bg-transparent font-bold text-slate-900 border-none p-0 focus:ring-0 w-full"
                            />
                        </div>
                        <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">Date</span>
                            <input 
                                type="date" 
                                value={documentDate}
                                onChange={(e) => setDocumentDate(e.target.value)}
                                className="bg-transparent font-medium text-slate-900 border-none p-0 focus:ring-0 w-full"
                            />
                        </div>
                        <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">Code Client</span>
                            <span className="font-medium">{selectedClient.code}</span>
                        </div>
                         <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">Règlement</span>
                            <span className="font-medium">Chèque</span>
                        </div>
                         <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">N° IF</span>
                            <span className="font-medium">33680825</span>
                        </div>
                    </div>
                </div>

                {/* --- Title --- */}
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-wider border-b-4 border-slate-900 inline-block pb-1 px-4">
                        {currentType}
                    </h2>
                </div>

                {/* --- Table --- */}
                <div className="flex-1 mb-8">
                    <table className="w-full text-sm border-collapse">
                        <thead>
                            <tr className="border-y-2 border-slate-800 text-slate-900">
                                <th className="py-2 px-2 text-left w-24 font-bold uppercase">Code</th>
                                <th className="py-2 px-2 text-left font-bold uppercase">Description</th>
                                <th className="py-2 px-2 text-center w-20 font-bold uppercase">Qté</th>
                                <th className="py-2 px-2 text-right w-32 font-bold uppercase">P.U. HT</th>
                                <th className="py-2 px-2 text-right w-32 font-bold uppercase">Montant HT</th>
                                <th className="py-2 px-2 text-right w-24 font-bold uppercase">TVA</th>
                                <th className="py-2 px-1 w-8 print:hidden"></th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-700">
                            {lines.map((line, index) => (
                                <tr key={line.id} className="border-b border-slate-200 group hover:bg-yellow-50/30 print:hover:bg-transparent">
                                    <td className="py-3 px-2 align-top">
                                        <input 
                                            type="text" 
                                            className="w-full bg-transparent border-none p-0 focus:ring-0 font-mono text-xs"
                                            value={line.article}
                                            placeholder="CODE"
                                            readOnly
                                        />
                                    </td>
                                    <td className="py-3 px-2 align-top relative">
                                        <input 
                                            type="text" 
                                            className="w-full bg-transparent border-none p-0 focus:ring-0 font-medium text-slate-900 placeholder:text-slate-300"
                                            value={line.description}
                                            onChange={(e) => updateLine(index, 'description', e.target.value)}
                                            onFocus={() => setActiveSearchIndex(index)}
                                            onBlur={() => setTimeout(() => setActiveSearchIndex(null), 200)}
                                            placeholder="Désignation du produit..."
                                        />
                                        {activeSearchIndex === index && (
                                            <div className="absolute left-0 top-full mt-1 w-full bg-white rounded shadow-xl border border-slate-200 z-50 max-h-48 overflow-y-auto print:hidden">
                                                {STOCKS_ITEMS.map(item => (
                                                    <div 
                                                        key={item.id}
                                                        onClick={() => selectProduct(index, item)}
                                                        className="px-3 py-2 hover:bg-yellow-100 cursor-pointer text-xs border-b border-slate-50 flex justify-between"
                                                    >
                                                        <span>{item.nom}</span>
                                                        <span className="font-mono">{item.sku}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </td>
                                    <td className="py-3 px-2 align-top">
                                        <input 
                                            type="number" 
                                            className="w-full bg-transparent border-none p-0 focus:ring-0 text-center"
                                            value={line.qty}
                                            onChange={(e) => updateLine(index, 'qty', parseFloat(e.target.value) || 0)}
                                        />
                                    </td>
                                    <td className="py-3 px-2 align-top">
                                        <input 
                                            type="number" 
                                            className="w-full bg-transparent border-none p-0 focus:ring-0 text-right font-mono"
                                            value={line.price}
                                            onChange={(e) => updateLine(index, 'price', parseFloat(e.target.value) || 0)}
                                        />
                                    </td>
                                    <td className="py-3 px-2 align-top text-right font-mono font-bold">
                                        {line.total.toLocaleString('fr-FR', {minimumFractionDigits: 2})}
                                    </td>
                                    <td className="py-3 px-2 align-top text-right text-slate-400">0.00</td>
                                    <td className="py-3 px-1 text-center opacity-0 group-hover:opacity-100 print:hidden">
                                        <button onClick={() => removeLine(line.id)} className="text-red-400 hover:text-red-600">
                                            <Trash2 size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            <tr className="print:hidden">
                                <td colSpan={7} className="py-4 px-2 text-center">
                                    <button 
                                        onClick={addLine}
                                        className="text-xs font-medium text-slate-400 hover:text-slate-700 uppercase tracking-wide border border-dashed border-slate-300 px-4 py-2 rounded hover:bg-slate-50 w-full"
                                    >
                                        + Ajouter une ligne
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* --- Footer --- */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 break-inside-avoid">
                    
                    <div className="flex-1 text-sm text-slate-600 italic">
                        <p className="mb-2">Arrêté le présent {currentType} à la somme de :</p>
                        <div className="bg-slate-50 p-3 border border-slate-200 rounded text-slate-900 font-bold print:border-slate-300 print:bg-transparent">
                           {totalInWords}
                        </div>
                         <div className="mt-12 border-t border-slate-300 w-48 pt-2 text-center text-xs uppercase font-bold text-slate-400">
                            Cachet et Signature
                        </div>
                    </div>

                    <div className="w-full md:w-80">
                        <div className="border border-slate-300 rounded-sm overflow-hidden">
                            <div className="flex justify-between px-4 py-2 border-b border-slate-300 bg-slate-50 print:bg-transparent">
                                <span className="font-bold text-slate-600 uppercase text-xs">Total HT</span>
                                <span className="font-mono font-bold">{subTotal.toLocaleString('fr-FR', {minimumFractionDigits: 2})}</span>
                            </div>
                            <div className="flex justify-between px-4 py-2 border-b border-slate-300">
                                <span className="font-bold text-slate-600 uppercase text-xs">TVA (0%)</span>
                                <span className="font-mono font-bold text-slate-500">0.00</span>
                            </div>
                            <div className="flex justify-between px-4 py-3 bg-slate-100 print:bg-gray-100">
                                <span className="font-bold text-slate-900 uppercase text-sm">Total TTC</span>
                                <span className="font-mono font-bold text-lg text-slate-900">{totalTTC.toLocaleString('fr-FR', {minimumFractionDigits: 2})}</span>
                            </div>
                        </div>
                         <div className="mt-4 flex justify-between items-center px-4 py-2 bg-slate-900 text-white rounded-sm shadow-sm print:bg-black print:text-white">
                            <span className="uppercase font-bold text-xs tracking-wider">Net à payer</span>
                            <span className="font-mono font-bold text-lg">{totalTTC.toLocaleString('fr-FR', {minimumFractionDigits: 2})} DH</span>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-[10px] text-center text-slate-400 border-t border-slate-100 pt-4">
                    Sté CROP-PROTECTION Sarl - Md.de Machine & Produits Agricoles - LOTIS COSUNAB N SIDI SLIMANE - TEL 05 37 50 36 01
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

const DocumentsView = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [docType, setDocType] = useState('Facture');
  const [selectedDoc, setSelectedDoc] = useState<any>(null);

  // Function to open modal with specific doc data
  const openEditModal = (doc: any) => {
    setSelectedDoc(doc);
    setDocType(doc.type);
    setIsModalOpen(true);
  };

  const openNewModal = (type: string) => {
    setSelectedDoc(null); // Clear selection for new doc
    setDocType(type);
    setIsModalOpen(true);
  };

  const filteredDocs = activeFilter === 'Tous' 
    ? DOCUMENTS_DATA 
    : DOCUMENTS_DATA.filter(doc => doc.type === activeFilter);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Filtres et Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm overflow-x-auto max-w-full">
           {['Tous', 'Facture', 'Devis', 'Bon de Livraison'].map(filter => (
             <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap
                  ${activeFilter === filter ? 'bg-yellow-400 text-slate-900 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
             >
               {filter === 'Tous' ? 'Tout' : filter + 's'}
             </button>
           ))}
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button onClick={() => openNewModal('Devis')} className="flex-1 sm:flex-none bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
              <FileText size={16} /> Nouveau Devis
           </button>
           <button onClick={() => openNewModal('Facture')} className="flex-1 sm:flex-none bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10">
              <Plus size={16} /> Nouvelle Facture
           </button>
        </div>
      </div>

      {/* Tableau Documents */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                    <tr>
                        <th className="px-6 py-4">Référence</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Client</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4 text-right">Montant TTC</th>
                        <th className="px-6 py-4">Statut</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {filteredDocs.map((doc) => (
                        <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors group">
                            <td className="px-6 py-4 font-medium text-slate-800">{doc.id}</td>
                            <td className="px-6 py-4">
                                <span className={`text-xs font-medium px-2 py-1 rounded border
                                  ${doc.type === 'Facture' ? 'bg-purple-50 text-purple-700 border-purple-100' : 
                                    doc.type === 'Devis' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                    'bg-orange-50 text-orange-700 border-orange-100'}`}>
                                  {doc.type}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-slate-600 font-medium">{doc.client}</td>
                            <td className="px-6 py-4 text-slate-500">{doc.date}</td>
                            <td className="px-6 py-4 text-right font-mono font-bold text-slate-800">{doc.montant.toFixed(2)} DH</td>
                            <td className="px-6 py-4"><StatusBadge status={doc.statut} /></td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                {/* Action Buttons now wired up */}
                                <button 
                                  className="p-1 text-slate-400 hover:text-slate-600" 
                                  title="Imprimer"
                                  onClick={() => openEditModal(doc)}
                                >
                                  <Printer size={16} />
                                </button>
                                <button 
                                  className="p-1 text-slate-400 hover:text-slate-600" 
                                  title="Télécharger PDF"
                                  onClick={() => openEditModal(doc)}
                                >
                                  <Download size={16} />
                                </button>
                                <button 
                                  className="p-1 text-slate-400 hover:text-slate-600"
                                  onClick={() => openEditModal(doc)}
                                >
                                  <Edit size={16} />
                                </button>
                              </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

      {/* Modal now receives initialData */}
      <NewDocumentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialType={docType} 
        initialData={selectedDoc} 
      />
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex overflow-hidden">
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar (Barre Latérale) */}
      <aside 
        className={`bg-slate-900 text-white z-50 transition-all duration-300 ease-in-out flex flex-col fixed md:static h-full
        ${sidebarCollapsed ? 'w-20' : 'w-64'}
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="h-20 flex items-center px-6 border-b border-slate-800/50">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-yellow-400 p-1.5 rounded-lg flex-shrink-0">
                <LayoutDashboard className="w-5 h-5 text-slate-900" strokeWidth={2.5} />
            </div>
            {!sidebarCollapsed && (
                <span className="text-xl font-bold tracking-tight whitespace-nowrap">
                    SokoStock<span className="text-yellow-400">.</span>
                </span>
            )}
          </div>
        </div>

        <nav className="flex-1 py-6 space-y-1 overflow-y-auto custom-scrollbar">
            <SidebarItem 
                icon={LayoutDashboard} 
                label="Tableau de bord" 
                active={activeTab === 'dashboard'} 
                onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }} 
                collapsed={sidebarCollapsed}
            />
            <SidebarItem 
                icon={FileText} 
                label="Ventes & Documents" 
                active={activeTab === 'sales'} 
                onClick={() => { setActiveTab('sales'); setMobileMenuOpen(false); }} 
                collapsed={sidebarCollapsed}
            />
            <SidebarItem 
                icon={Package} 
                label="Stock / Produits" 
                active={activeTab === 'products'} 
                onClick={() => { setActiveTab('products'); setMobileMenuOpen(false); }} 
                collapsed={sidebarCollapsed}
            />
            <SidebarItem 
                icon={Users} 
                label="Clients" 
                active={activeTab === 'customers'} 
                onClick={() => setActiveTab('customers')} 
                collapsed={sidebarCollapsed}
            />
            <SidebarItem 
                icon={BarChart3} 
                label="Rapports" 
                active={activeTab === 'reports'} 
                onClick={() => setActiveTab('reports')} 
                collapsed={sidebarCollapsed}
            />
             <SidebarItem 
                icon={Briefcase} 
                label="Collaborateurs" 
                active={activeTab === 'collab'} 
                onClick={() => setActiveTab('collab')} 
                collapsed={sidebarCollapsed}
            />
             <SidebarItem 
                icon={DollarSign} 
                label="Finances" 
                active={activeTab === 'finances'} 
                onClick={() => setActiveTab('finances')} 
                collapsed={sidebarCollapsed}
            />
        </nav>

        <div className="p-4 border-t border-slate-800">
            <SidebarItem 
                icon={Settings} 
                label="Paramètres" 
                active={activeTab === 'settings'} 
                onClick={() => setActiveTab('settings')} 
                collapsed={sidebarCollapsed}
            />
        </div>
      </aside>

      {/* Contenu Principal */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-6 lg:px-8">
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                    className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
                >
                    <Menu size={20} />
                </button>
                <button 
                    onClick={toggleSidebar} 
                    className="hidden md:block p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
                >
                    <Menu size={20} />
                </button>
                
                <div className="hidden sm:flex items-center text-sm font-medium text-slate-500">
                    <span>Application</span>
                    <span className="mx-2">/</span>
                    <span className="text-slate-900 capitalize">
                      {activeTab === 'dashboard' ? 'Tableau de bord' :
                       activeTab === 'sales' ? 'Ventes & Documents' :
                       activeTab === 'products' ? 'Gestion de Stock' : activeTab}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative hidden sm:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        placeholder="Rechercher..." 
                        className="pl-10 pr-4 py-2 rounded-full bg-slate-100 border-none text-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none w-64 transition-all"
                    />
                </div>
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                
                <div className="h-8 w-px bg-slate-200 mx-1"></div>

                <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1.5 rounded-lg transition-colors">
                    <div className="text-right hidden md:block">
                        <div className="text-sm font-bold text-slate-800">Mohamed S.</div>
                        <div className="text-xs text-slate-500">Administrateur</div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center font-bold border-2 border-white shadow-sm">
                        MS
                    </div>
                    <ChevronDown size={16} className="text-slate-400 hidden sm:block" />
                </div>
            </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scroll-smooth">
           <div className="max-w-7xl mx-auto">
                {activeTab === 'dashboard' && <DashboardView />}
                {activeTab === 'products' && <InventoryView />}
                {activeTab === 'sales' && <DocumentsView />}
                {['customers', 'reports', 'settings', 'collab', 'finances'].includes(activeTab) && (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400 animate-fade-in">
                        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <Briefcase size={32} className="opacity-50" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-600">Module en construction</h3>
                        <p className="text-sm">La section {activeTab} sera disponible dans la prochaine mise à jour.</p>
                    </div>
                )}
           </div>
        </main>
      </div>
    </div>
  );
}