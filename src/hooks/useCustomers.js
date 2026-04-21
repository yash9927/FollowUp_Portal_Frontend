import { useDispatch, useSelector } from 'react-redux';
import {
  addCustomer,
  updateCustomer,
  deleteCustomer,
  setSelectedCustomer,
  setFilters,
  clearFilters,
  getSingleCustomer,
} from '../store/slices/customerSlice';

export const useCustomers = () => {
  const dispatch = useDispatch();
  const { customers, selectedCustomer, isLoading, error, filters } = useSelector(
    (state) => state.customers
  );

  // Filter customers based on search and status
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      !filters.search ||
      customer.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      customer.phone.includes(filters.search) ||
      customer.email?.toLowerCase().includes(filters.search.toLowerCase());

    const matchesStatus = !filters.status || customer.status === filters.status;

    const matchesService = !filters.service || customer.service === filters.service;

    return matchesSearch && matchesStatus && matchesService;
  });

  const addNewCustomer = (customerData) => {
    dispatch(addCustomer(customerData));
  };

  const fetchOne = (id) => {
  dispatch(getSingleCustomer(id)).then((action) => {
    // Once fetched, set it as the selected customer to open the form
    dispatch(setSelectedCustomer(action.payload));
  });
};

  const editCustomer = (customerData) => {
    dispatch(updateCustomer(customerData));
  };

  const removeCustomer = (customerId) => {
    dispatch(deleteCustomer(customerId));
  };

  const selectCustomer = (customer) => {
    dispatch(setSelectedCustomer(customer));
  };

  const updateFilters = (newFilters) => {
    dispatch(setFilters(newFilters));
  };

  const resetFilters = () => {
    dispatch(clearFilters());
  };

  return {
    customers: filteredCustomers,
    allCustomers: customers,
    selectedCustomer,
    isLoading,
    error,
    filters,
    addCustomer: addNewCustomer,
    updateCustomer: editCustomer,
    deleteCustomer: removeCustomer,
    fetchSingleCustomer: fetchOne,
    selectCustomer,
    updateFilters,
    resetFilters,
  };
};