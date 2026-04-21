import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchCustomerById } from '../../api/customerApi';
import { motion, AnimatePresence } from 'framer-motion';
import { useCustomers } from '../../hooks/useCustomers';
import { useMetaOptions } from '../../hooks/useMetaOptions';
import { fetchCustomers } from '../../store/slices/customerSlice';
import { Input, Dropdown } from '../../components/ui/FormElements';
import CustomerTable from '../../components/customers/CustomerTable';
import CustomerForm from '../../components/customers/CustomerForm';
import Modal from '../../components/ui/Modal';
import DeleteCustomerModal from '../../components/customers/DeleteCustomerModal';

const Icons = {
  Search: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>,
  Reset: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><polyline points="3 3 3 8 8 8"></polyline></svg>,
  Plus: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
};

const CustomersPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { statuses, services, loading: metaLoading } = useMetaOptions();
  const { 
    customers, 
    addCustomer, 
    deleteCustomer, 
    updateCustomer, 
    updateFilters, 
    resetFilters 
  } = useCustomers();

  // LOCAL STATE for Manual Searching (prevents auto-filtering on type)
  const [localFilters, setLocalFilters] = useState({
    search: '',
    status: '',
    service: ''
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);

  /** Open edit modal when navigated from customer detail ("Edit in list") */
  useEffect(() => {
    const fid = location.state?.focusCustomerId;
    if (fid == null || !customers.length) return;
    const match = customers.find((c) => String(c._id || c.id) === String(fid));
    if (!match) return;
    (async () => {
      const customerId = match._id || match.id;
      try {
        const data = await fetchCustomerById(customerId);
        setSelectedCustomer(data);
      } catch {
        setSelectedCustomer(match);
      }
      setIsModalOpen(true);
      navigate('.', { replace: true, state: {} });
    })();
  }, [location.state?.focusCustomerId, customers, navigate]);

  // MANUAL SEARCH: Applies filters and forces a Network API Call
  const handleSearch = () => {
    updateFilters(localFilters); // Apply filters to Redux
    dispatch(fetchCustomers());  // Force the Network Tab Call
    setHasSearched(true);
    setCurrentPage(1);
  };

  // MANUAL RESET: Clears inputs and forces a Network API Call
  const handleReset = () => {
    setLocalFilters({ search: '', status: '', service: '' }); // Clear UI
    resetFilters(); // Clear Redux
    dispatch(fetchCustomers()); // Force the Network Tab Call
    setHasSearched(false);
    setCurrentPage(1);
  };

  const handleSave = (customerData) => {
    if (selectedCustomer) {
      updateCustomer({ ...customerData, _id: selectedCustomer._id });
    } else {
      addCustomer(customerData);
    }
    setIsModalOpen(false);
  };

  // Edit Handler: Fetches fresh data from API by ID
  const handleEditClick = async (customer) => {
    const customerId = customer._id || customer.id;
    try {
      // This forces the GET BY ID call in the Network Tab
      const data = await fetchCustomerById(customerId);
      setSelectedCustomer(data);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error fetching customer from API:", error);
      // Fallback to local table data if API fails
      setSelectedCustomer(customer);
      setIsModalOpen(true);
    }
  };

  const indexOfLastRecord = currentPage * entriesPerPage;
  const indexOfFirstRecord = indexOfLastRecord - entriesPerPage;
  const currentRecords = customers.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(customers.length / entriesPerPage);

  return (
    <div className="w-full flex flex-col justify-start min-h-full p-6">
      <motion.div 
        layout 
        className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden"
      >
        <div className="w-full bg-primary-900 px-6 flex justify-between items-center">
          <div className="text-sm font-semibold py-3 text-white tracking-wide uppercase">
            Search Parameters
          </div>
          <button 
            onClick={() => { setSelectedCustomer(null); setIsModalOpen(true); }}
            className="h-8 px-4 bg-white text-primary-800 rounded text-sm font-semibold hover:bg-secondary-50 transition-all flex items-center gap-2"
          >
            {Icons.Plus} Add Customer
          </button>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-secondary-500 uppercase mb-1.5">Customer Name / Phone</label>
              <Input 
                placeholder="Search..." 
                value={localFilters.search}
                onChange={(e) => setLocalFilters({ ...localFilters, search: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-secondary-500 uppercase mb-1.5">Status</label>
              <Dropdown 
                name="status"
                options={statuses}
                value={localFilters.status}
                onChange={(e) => setLocalFilters({ ...localFilters, status: e.target.value })}
                includeEmptyOption
                emptyLabel="All statuses"
                disabled={metaLoading}
                placeholder={metaLoading ? 'Loading…' : 'All statuses'}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-secondary-500 uppercase mb-1.5">Service</label>
              <Dropdown 
                name="service"
                options={services}
                value={localFilters.service}
                onChange={(e) => setLocalFilters({ ...localFilters, service: e.target.value })}
                includeEmptyOption
                emptyLabel="All services"
                disabled={metaLoading}
                placeholder={metaLoading ? 'Loading…' : 'All services'}
              />
            </div>
          </div>
        </div>

        <div className="px-6 py-3 bg-secondary-50 border-t border-secondary-100 flex justify-end gap-3">
          <button 
            onClick={handleReset}
            className="h-9 px-5 flex items-center gap-2 bg-white border border-secondary-300 text-secondary-700 rounded-lg text-sm font-medium hover:bg-secondary-100 transition-all"
          >
            {Icons.Reset} Reset
          </button>
          <button 
            onClick={handleSearch}
            className="h-9 px-6 flex items-center gap-2 bg-primary-900 text-white rounded-lg text-sm font-medium hover:bg-primary-800 transition-all shadow-sm"
          >
            {Icons.Search} Search
          </button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {hasSearched ? (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: "100vh" }} 
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100vh" }}    
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} 
            className="w-full mt-6"
          >
            <div className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
              <div className="w-full bg-primary-900 px-6 py-3">
                <div className="text-sm font-semibold text-white tracking-wide uppercase">
                  Customer List ({customers.length} records)
                </div>
              </div>
              
              <CustomerTable 
                customers={currentRecords} 
                onEdit={handleEditClick}
                onDelete={(id) => { 
                  setSelectedCustomer(customers.find(x => x._id === id || x.id === id)); 
                  setIsDeleteModalOpen(true); 
                }}
              />
              
              <div className="px-6 py-3 bg-secondary-50 border-t border-secondary-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-secondary-600">
                  Show 
                  <select 
                    value={entriesPerPage}
                    onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
                    className="border border-secondary-300 rounded px-2 py-1 text-sm bg-white"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                  </select>
                  entries
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    className="px-3 py-1 text-sm border rounded disabled:opacity-40 hover:bg-white transition-colors"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-secondary-600 px-3">
                    Page {currentPage} of {totalPages || 1}
                  </span>
                  <button 
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="px-3 py-1 text-sm border rounded disabled:opacity-40 hover:bg-white transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full mt-20 flex flex-col items-center justify-center text-center"
          >
            <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-secondary-400">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <div className="text-lg font-bold text-secondary-800 mb-2">Ready to Search</div>
            <div className="text-sm text-secondary-500">Use the parameters above to find customers.</div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedCustomer ? "Edit Customer" : "Add New Customer"}>
        <CustomerForm 
          customer={selectedCustomer}
          onCancel={() => setIsModalOpen(false)} 
          onSave={handleSave} 
        />
      </Modal>

      <DeleteCustomerModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => { 
          deleteCustomer(selectedCustomer._id || selectedCustomer.id); 
          setIsDeleteModalOpen(false); 
        }}
        customerName={selectedCustomer?.name}
      />
    </div>
  );
};

export default CustomersPage;