import { USE_MOCK_API } from "./config";
import * as mock from "./mockApi"; // mock

const api = {
  getLists: mock.getLists,
  addList: mock.addList,
  updateList: mock.updateList,
  removeList: mock.removeList,
};

export default api;
