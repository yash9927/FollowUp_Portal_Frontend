import { useDispatch, useSelector } from 'react-redux';
import { 
  addFollowup, 
  updateFollowup, 
  deleteFollowup, 
  completeFollowupTask 
} from '../store/slices/followupSlice';

export const useFollowups = () => {
  const dispatch = useDispatch();
  const { followups, isLoading, error } = useSelector((state) => state.followups);

  const today = new Date().toISOString().split('T')[0];

  const todayFollowups = followups.filter(f => f.date === today && f.status === 'pending');
  const upcomingFollowups = followups.filter(f => f.date > today && f.status === 'pending');
  const overdueFollowups = followups.filter(f => f.date < today && f.status === 'pending');
  const completedFollowups = followups.filter(f => f.status === 'completed');

  const addNewFollowup = (data) => dispatch(addFollowup(data));
  const editFollowup = (data) => dispatch(updateFollowup(data));
  const removeFollowup = (id) => dispatch(deleteFollowup(id));
  
  // NOTE: Pass the entire followup object here, not just the ID!
  const markComplete = (followup) => dispatch(completeFollowupTask(followup));

  return {
    followups,
    todayFollowups,
    upcomingFollowups,
    overdueFollowups,
    completedFollowups,
    isLoading,
    error,
    addFollowup: addNewFollowup,
    updateFollowup: editFollowup,
    deleteFollowup: removeFollowup,
    completeFollowup: markComplete,
  };
};