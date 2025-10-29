
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { MOCK_ASSETS, MOCK_TRANSACTIONS, MOCK_MARKET_INDICES } from '../constants';
import { DollarSignIcon, ReceiptIcon } from './Icons';
import StockChart from './StockChart';

const AssetCard: React.FC<{ asset: typeof MOCK_ASSETS[0] }> = ({ asset }) => (
  <div className="bg-gray-800 p-4 rounded-lg flex items-center justify-between">
    <div className="flex items-center">
      <div className="p-2 bg-gray-700 rounded-full mr-4">{asset.icon}</div>
      <div>
        <p className="font-bold text-white">{asset.name}</p>
        <p className="text-sm text-gray-400">{asset.ticker}</p>
      </div>
    </div>
    <div>
      <p className="font-semibold text-white text-right">${asset.value.toFixed(2)}</p>
      <p className={`text-sm text-right ${asset.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
        {asset.change > 0 ? '+' : ''}{asset.change.toFixed(2)}%
      </p>
    </div>
  </div>
);

const TransactionRow: React.FC<{ tx: typeof MOCK_TRANSACTIONS[0] }> = ({ tx }) => (
  <li className="flex justify-between items-center py-3">
    <div>
      <p className="font-medium text-white">{tx.description}</p>
      <p className="text-sm text-gray-400">{tx.date}</p>
    </div>
    <p className={`font-semibold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
      {tx.type === 'deposit' ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
    </p>
  </li>
);

const MarketIndexCard: React.FC<{ index: typeof MOCK_MARKET_INDICES[0] }> = ({ index }) => (
    <div className="bg-gray-800 p-4 rounded-lg">
        <p className="text-sm text-gray-400">{index.name}</p>
        <p className="text-xl font-bold text-white">{index.value.toFixed(2)}</p>
        <p className={`text-sm font-semibold ${index.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {index.change >= 0 ? '▲' : '▼'} {Math.abs(index.change).toFixed(2)}%
        </p>
    </div>
);

const Dashboard: React.FC = () => {
  const { selectedPersona } = useAppContext();

  return (
    <div className="p-8 h-full overflow-y-auto bg-gray-900">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">안녕하세요, {selectedPersona?.name}님!</h1>
        <p className="text-gray-400">오늘의 금융 현황을 확인해보세요.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {MOCK_MARKET_INDICES.map(index => <MarketIndexCard key={index.name} index={index}/>)}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-white">포트폴리오 개요</h2>
             <StockChart />
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="flex items-center text-xl font-bold mb-4 text-white">
              <ReceiptIcon className="h-6 w-6 mr-2 text-blue-400"/>
              최근 거래 내역
            </h2>
            <ul className="divide-y divide-gray-700">
              {MOCK_TRANSACTIONS.map(tx => <TransactionRow key={tx.id} tx={tx} />)}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="flex items-center text-xl font-bold mb-4 text-white">
                <DollarSignIcon className="h-6 w-6 mr-2 text-green-400"/>
                보유 자산
            </h2>
            <div className="space-y-4">
              {MOCK_ASSETS.map(asset => <AssetCard key={asset.ticker} asset={asset} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
