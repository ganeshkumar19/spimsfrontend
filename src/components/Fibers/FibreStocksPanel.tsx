import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import debounce from 'lodash.debounce';
import FibersToolbar from './FibersToolbar';
import StockTable from '../stock/FiberStockTable';
import Pagination from '../Pagination';
import AddFiberStockModal from '../stock/AddFiberStockModal';
import { StockItem } from '@/types/stock';
import EditFiberStockModal from '../stock/EditFiberStockModal';
import toast from 'react-hot-toast';
import StockSummaryCard from '../stock/StockSummaryCard';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import ExportDropdown from '../stock/ExportDropdown';
import ViewLogsModal, { StockLogEntry } from '../stock/ViewStockLogsModal';
import useAuthStore from '@/hooks/auth';
import { getAllStocks } from '@/api/stocks';

const FiberStocksPanel = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [showModal, setShowModal] = useState(false);
  const [editingStock, setEditingStock] = useState<StockItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [exportCurrentPageOnly, setExportCurrentPageOnly] = useState(false);
  const [stockLogs, setStockLogs] = useState<Record<string, StockLogEntry[]>>({});
  const [viewingLogsId, setViewingLogsId] = useState<string | null>(null);

  const currentUser = useAuthStore.getState().user;

  // 🔹 Fetch stocks from API
  const { data: stockData = [], isLoading, isError } = useQuery({
    queryKey: ['stocks'],
    queryFn: getAllStocks,
  });

  // 🔹 Build unique category list from stockData
  const categories = useMemo(() => {
    const set = new Set<string>();
    stockData.forEach(item => set.add(item.categoryName || 'Uncategorized'));
    return Array.from(set);
  }, [stockData]);

  // 🔹 Debounced search
  const handleSearchChange = debounce((value: string) => {
    setSearch(value);
    setPage(1);
  }, 300);

  const handleAddStock = () => {
    setShowModal(true);
  };

  const handleModalSubmit = (data: {
    fibre_name: string;
    category: string;
    stock_kg: number;
    threshold_kg: number;
  }) => {
    // TODO: Hook this up to createStock API mutation
    toast.success('Stock added successfully!');
    setShowModal(false);
  };

  const handleUpdateStock = (updatedItem: StockItem) => {
    // TODO: Hook this up to updateStock API mutation
    toast.success('Stock updated successfully!');
    setEditingStock(null);
  };

  const handleExport = (format: 'xlsx' | 'pdf') => {
    const exportData = (exportCurrentPageOnly ? paginatedStock : filteredStock).map(item => ({
      Fibre: item.fibreName,
      Category: item.categoryName,
      'Stock (kg)': item.stockKg,
      'Threshold (kg)': item.thresholdKg,
      'Last Updated': item.lastUpdated,
    }));

    if (format === 'xlsx') {
      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Fiber Stock');
      XLSX.writeFile(workbook, 'fiber-stock.xlsx');
    }

    if (format === 'pdf') {
      const doc = new jsPDF();
      autoTable(doc, {
        head: [['Fibre', 'Category', 'Stock (kg)', 'Threshold (kg)', 'Last Updated']],
        body: exportData.map(item => Object.values(item)),
      });
      doc.save('fiber-stock.pdf');
    }
  };

  const filteredStock = useMemo(() => {
    return stockData.filter((item) => {
      const matchesSearch =
        item.fibreName?.toLowerCase().includes(search.toLowerCase()) ||
        item.categoryName?.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = !categoryFilter || item.categoryName === categoryFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, categoryFilter, stockData]);

  const paginatedStock = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return filteredStock.slice(start, end);
  }, [filteredStock, page, rowsPerPage]);

  return (
    <div className="p-4 text-gray-700 dark:text-gray-200">
      {isLoading && <p>Loading stocks...</p>}
      {isError && <p className="text-red-500">Failed to fetch stocks.</p>}

      {!isLoading && !isError && (
        <>
          <StockSummaryCard stock={stockData} />

          <FibersToolbar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onSearchChange={handleSearchChange}
            onAddClick={handleAddStock}
            placeholder="Search stock..."
            buttonText="+ Add Stock"
            filter={categoryFilter}
            setFilter={setCategoryFilter}
            filterOptions={categories}
          />

          <div className="flex justify-end mb-4">
            <ExportDropdown
              onExport={handleExport}
              exportCurrentPageOnly={exportCurrentPageOnly}
              setExportCurrentPageOnly={setExportCurrentPageOnly}
            />
          </div>

          <StockTable
            stock={paginatedStock}
            onEditClick={setEditingStock}
            onViewLogsClick={(id) => setViewingLogsId(id)}
            currentUser={currentUser ? { role: currentUser.role.name } : null}
          />

          <Pagination
            page={page}
            setPage={setPage}
            rowsPerPage={rowsPerPage}
            setRowsPerPage={setRowsPerPage}
            total={filteredStock.length}
            options={[5, 10, 20, 50]}
          />

          <AddFiberStockModal
            key={showModal ? 'open' : 'closed'}
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            onSubmit={handleModalSubmit}
            categories={categories}
          />

          {editingStock && (
            <EditFiberStockModal
              item={editingStock}
              onClose={() => setEditingStock(null)}
              onUpdate={handleUpdateStock}
              categories={categories}
            />
          )}

          {viewingLogsId && (
            <ViewLogsModal
              isOpen={!!viewingLogsId}
              onClose={() => setViewingLogsId(null)}
              logs={stockLogs[viewingLogsId] || []}
            />
          )}
        </>
      )}
    </div>
  );
};

export default FiberStocksPanel;
