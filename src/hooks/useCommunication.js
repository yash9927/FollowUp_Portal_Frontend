import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCommunications,
  fetchTemplates,
  sendNewMessage,
} from '../store/slices/communicationSlice';
import { communicationApi } from '../services/api';
import { useEffect, useCallback } from 'react';

export const useCommunication = () => {
  const dispatch = useDispatch();
  const { history, templates, loading, error } = useSelector(
    (state) => state.communication
  );

  useEffect(() => {
    dispatch(fetchCommunications());
    dispatch(fetchTemplates());
  }, [dispatch]);

  /** Returns a thunk promise — use .unwrap() in async handlers */
  const logCommunication = (data) => dispatch(sendNewMessage(data));

  const getCustomerHistory = (customerId) => {
    const sid = String(customerId);
    return history.filter(
      (comm) =>
        String(comm.customerId) === sid || String(comm.customerId) === customerId
    );
  };

  const createTemplate = useCallback(
    async (payload) => {
      await communicationApi.createTemplate(payload);
      dispatch(fetchTemplates());
    },
    [dispatch]
  );

  const updateTemplate = useCallback(
    async (data) => {
      const tid = data._id ?? data.id;
      const { _id, id, ...rest } = data;
      await communicationApi.updateTemplate(tid, rest);
      dispatch(fetchTemplates());
    },
    [dispatch]
  );

  const deleteTemplate = useCallback(
    async (rawId) => {
      const tid = rawId?._id ?? rawId?.id ?? rawId;
      await communicationApi.deleteTemplate(tid);
      dispatch(fetchTemplates());
    },
    [dispatch]
  );

  const whatsappTemplates = templates.filter((t) => t.type === 'whatsapp');
  const emailTemplates = templates.filter((t) => t.type === 'email');

  return {
    communicationHistory: history,
    whatsappTemplates,
    emailTemplates,
    allTemplates: templates,
    isLoading: loading,
    error,
    logCommunication,
    getCustomerHistory,
    refreshCommunication: () => dispatch(fetchCommunications()),
    refreshTemplates: () => dispatch(fetchTemplates()),
    createTemplate,
    updateTemplate,
    deleteTemplate,
  };
};
