import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import classes from "../store/classes/classesSlice"
import matieres from "../store/matieres/matieresSlice"
import etudaint from "../store/etudiants/etudaintsSlice"
import enseignants from "../store/enseignants/enseignantsSlice"
import emploiDeTemps from "../store/emploiDeTemps/emploiDeTempsSlice"
import auth from "../store/auth/authSlice";
import notes from "../store/note/notesSlice"
import Bulletins from "../store/bulletins/bulletins.Slice"
const rootPersistConfig = {
  key: "root",
  storage,
  whitelist: ["classes", "matieres", "enseignants", "auth","etudaint"],
};
const classesPersistConfig = {
  key: "classes",
  storage,
};
const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["accessToken"]
};
const matieresPersistConfig = {
  key: "matieres",
  storage,
};
const enseignantsPersistConfig = {
  key: "enseignants",
  storage
}
const etudaintPersistConfig = {
  key: "etudaint",
  storage
}
const rootReducer = combineReducers({
  classes: persistReducer(classesPersistConfig, classes),
  matieres: persistReducer(matieresPersistConfig, matieres),
  etudaint: persistReducer(etudaintPersistConfig, etudaint),
  enseignants: persistReducer(enseignantsPersistConfig, enseignants),
  emploiDeTemps,
  auth: persistReducer(authPersistConfig, auth),
  notes,
  Bulletins
});
const persistedReducer = persistReducer(rootPersistConfig, rootReducer);
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
          "toasts/addToast",
        ],
        ignoredPaths: [/^toasts\.records\.\d+\.onCloseToast$/],
      },
    }),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
const persistor = persistStore(store);
export { store, persistor };
