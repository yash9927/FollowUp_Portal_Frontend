import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  fetchAllCustomers, 
  searchCustomersApi,
  createNewCustomer, 
  updateCustomerById, 
  removeCustomerById,
  fetchCustomerById
} from '../../api/customerApi';

// 1. Create Async Thunks — uses /search when Redux filters are set
export const fetchCustomers = createAsyncThunk(
  'customers/fetchAll',
  async (_, { getState }) => {
    const { filters } = getState().customers;
    const hasFilters = filters.search || filters.status || filters.service;
    if (hasFilters) {
      return await searchCustomersApi(filters);
    }
    return await fetchAllCustomers();
  }
);

export const addCustomer = createAsyncThunk('customers/add', async (customerData) => {
  return await createNewCustomer(customerData);
});

export const getSingleCustomer = createAsyncThunk('customers/getOne', async (id) => {
  return await fetchCustomerById(id);
});

export const updateCustomer = createAsyncThunk('customers/update', async (customerData) => {
  // MongoDB uses _id. We extract it to use in the URL, and send the rest of the data as the update payload
  const idToUpdate = customerData._id || customerData.id; 
  return await updateCustomerById(idToUpdate, customerData);
});

export const deleteCustomer = createAsyncThunk('customers/delete', async (id) => {
  await removeCustomerById(id);
  return id; // Return the ID so we know which one to remove from the UI
});

// 2. Initial State (No more dummy data!)
const initialState = {
  customers: [], 
  selectedCustomer: null,
  isLoading: false,
  error: null,
  filters: { search: '', status: '', service: '' },
};

// 3. The Slice
const customerSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    setSelectedCustomer: (state, action) => { 
      state.selectedCustomer = action.payload; 
    },
    setFilters: (state, action) => { 
      state.filters = { ...state.filters, ...action.payload }; 
    },
    clearFilters: (state) => { 
      state.filters = { search: '', status: '', service: '' }; 
    },
  },
  // extraReducers handle the Async Thunks (API Calls)
  extraReducers: (builder) => {
    builder
      // Fetch Customers
      .addCase(fetchCustomers.pending, (state) => { 
        state.isLoading = true; 
        state.error = null;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.customers = action.payload; // Set the data from MongoDB
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      
      // Add Customer
      .addCase(addCustomer.fulfilled, (state, action) => {
        state.customers.unshift(action.payload); // Add new customer to top of the list
      })
      
      // Update Customer
      .addCase(updateCustomer.fulfilled, (state, action) => {
        const index = state.customers.findIndex(
          c => c._id === action.payload._id || c.id === action.payload.id
        );
        if (index !== -1) {
          state.customers[index] = action.payload; // Replace old data with new data
        }
      })
      
      // Delete Customer
      .addCase(deleteCustomer.fulfilled, (state, action) => {
        state.customers = state.customers.filter(
          c => c._id !== action.payload && c.id !== action.payload
        );
      });
  },
});

export const { setSelectedCustomer, setFilters, clearFilters } = customerSlice.actions;
export default customerSlice.reducer;