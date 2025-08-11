import React, { useState } from 'react';
import Modal from '../Modal';
import Select from 'react-select';

interface AddFiberStockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FiberStockFormData) => void;
  categoryOptionsList: string[];
}

interface FiberStockFormData {
  fibreName: string;
  category: string;
  stockKg: number;
  thresholdKg: number;
}

const AddFiberStockModal: React.FC<AddFiberStockModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  categoryOptionsList
}) => {
  const [formData, setFormData] = useState({
    fibreName: '',
    category: '',
    stockKg: '',
    thresholdKg: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategorySelect = (selectedOption: { value: string; label: string } | null) => {
    setFormData((prev) => ({
      ...prev,
      category: selectedOption ? selectedOption.value : '',
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: FiberStockFormData = {
      fibreName: formData.fibreName.trim(),
      category: formData.category,
      stockKg: parseFloat(formData.stockKg),
      thresholdKg: parseFloat(formData.thresholdKg),
    };

    onSubmit(payload);
    onClose();
  };

  const categoryOptions = categoryOptionsList.map((cat) => ({
    value: cat,
    label: cat,
  }));

  if (!isOpen) return null;

  return (
    <Modal onClose={onClose}>
      <h2 className="text-lg font-semibold mb-4">Add or Update Stock</h2>

      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        {/* Fibre Name */}
        <div>
          <label className="block mb-1 font-medium">Fibre Name</label>
          <input
            type="text"
            name="fibreName"
            value={formData.fibreName}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="Enter fibre name"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-1 font-medium">Category</label>
          <Select
            options={categoryOptions}
            onChange={handleCategorySelect}
            value={
              formData.category
                ? { value: formData.category, label: formData.category }
                : null
            }
            placeholder="Select Category"
            className="react-select-container"
            classNamePrefix="react-select"
          />
        </div>

        {/* Stock KG */}
        <div>
          <label className="block mb-1 font-medium">Stock (kg)</label>
          <input
            type="number"
            name="stockKg"
            value={formData.stockKg}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="e.g., 50"
            required
          />
        </div>

        {/* Threshold KG */}
        <div>
          <label className="block mb-1 font-medium">Threshold (kg)</label>
          <input
            type="number"
            name="thresholdKg"
            value={formData.thresholdKg}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="e.g., 20"
            required
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end pt-2 gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddFiberStockModal;
