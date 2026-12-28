
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Fundamental1 from "../pages/Fundamental1/Fundamental1";
import Fundamental1Year from "../pages/Fundamental1/Fundamental1Year";
import Subject from "../pages/Fundamental1/Subject/Subject";
import Attempt from "../pages/Fundamental1/Attempt/Attempt";
import Fundamental2 from "../pages/Fundamental2/Fundamental2";
import Fundamental2Year from "../pages/Fundamental2/Fundamental2Year";
import Fundamental2Subject from "../pages/Fundamental2/Subject/Subject";
import Fundamental2Attempt from "../pages/Fundamental2/Attempt/Attempt";
import EnsinoMedio from "../pages/EnsinoMedio/EnsinoMedio";
import EnsinoMedioSerie from "../pages/EnsinoMedio/EnsinoMedioSerie";
import EnsinoMedioSubject from "../pages/EnsinoMedio/Subject/Subject";
import EnsinoMedioAttempt from "../pages/EnsinoMedio/Attempt/Attempt";
import History from "../pages/History/History";
import AttemptResult from "../pages/History/AttemptResult";
import Account from "../pages/Account/Account";
import Privacy from "../pages/Privacy/Privacy";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Register />} />
      </Route>

      {/* Política de privacidade — acesso público */}
      <Route path="/privacidade" element={<Privacy />} />

      {/* Rotas protegidas */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />

        <Route path="/minha-conta" element={<Account />} />

        <Route path="/historico" element={<History />} />
        <Route
          path="/historico/:attemptId"
          element={<AttemptResult />}
        />

        <Route path="/fundamental-1" element={<Fundamental1 />} />
        <Route
          path="/fundamental-1/:ano"
          element={<Fundamental1Year />}
        />
        <Route
          path="/fundamental-1/:ano/:materia"
          element={<Subject />}
        />
        <Route
          path="/fundamental-1/:ano/:materia/atividade/:attemptId"
          element={<Attempt />}
        />
        <Route
          path="/fundamental-1/:ano/teste-final/:attemptId"
          element={<Attempt />}
        />
        <Route path="/fundamental-2" element={<Fundamental2 />} />
        <Route
          path="/fundamental-2/:ano"
          element={<Fundamental2Year />}
        />
        <Route
          path="/fundamental-2/:ano/:materia"
          element={<Fundamental2Subject />}
        />
        <Route
          path="/fundamental-2/:ano/:materia/atividade/:attemptId"
          element={<Fundamental2Attempt />}
        />
        <Route
          path="/fundamental-2/:ano/teste-final/:attemptId"
          element={<Fundamental2Attempt />}
        />
        <Route path="/ensino-medio" element={<EnsinoMedio />} />
        <Route
          path="/ensino-medio/:serie"
          element={<EnsinoMedioSerie />}
        />
        <Route
          path="/ensino-medio/:serie/:materia"
          element={<EnsinoMedioSubject />}
        />
        <Route
          path="/ensino-medio/:serie/:materia/atividade/:attemptId"
          element={<EnsinoMedioAttempt />}
        />
        <Route
          path="/ensino-medio/:serie/teste-final/:attemptId"
          element={<EnsinoMedioAttempt />}
        />
      </Route>

      {/* Rotas inexistentes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
