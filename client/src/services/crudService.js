// GET, POST, PUT and DELETE for one resource.
import api, { unwrap } from "./api";

export const crudService = (path) => ({
  list: (params) => api.get(path, { params }).then(unwrap),
  get: (id) => api.get(`${path}/${id}`).then(unwrap),
  create: (body) => api.post(path, body).then(unwrap),
  update: (id, body) => api.put(`${path}/${id}`, body).then(unwrap),
  remove: (id) => api.delete(`${path}/${id}`),
});
