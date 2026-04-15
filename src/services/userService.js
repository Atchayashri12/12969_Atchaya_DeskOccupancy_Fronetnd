import api from './api'
 
/** Admin: create a new employee or admin account */
export const createUser = (data) => api.post('/admin/users', data).then(r => r.data)

 