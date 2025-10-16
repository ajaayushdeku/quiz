import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "styled-components";

import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import RoundSelect from "./pages/RoundSelect";
import RoundIntro from "./pages/RoundIntro";
import { GlobalStyle } from "./GlobalStyle";

import GeneralQuiz from "./components/rounds/GeneralQuiz";
import SubjectQuiz from "./components/rounds/SubjectQuiz";
import RapidFireQuiz from "./components/rounds/RapidFireQuiz";
import BuzzerQuiz from "./components/rounds/BuzzerQuiz";
import QuickResponseQuiz from "./components/rounds/QuickResponseQuiz";
import EstimationQuiz from "./components/rounds/EstimationQuiz";

import Testing from "./components/Testing/Testing";
import DUMMY from "./components/Testing/DUMMY";

import QuizWrapper from "./components/QuizWrapper";

import Dashboard from "./components/dashboard/Dashboard";
import AdminLogin from "./pages/AdminLogin";
import ResultsPage from "./pages/ResultsPage";
import QuizMasterLogin from "./pages/QuizMasterLogin";
import QuizSelector from "./pages/QuizSelector";

const App = () => {
  const theme = {
    colors: {
      heading: "#18181d",
      text: "rgba(29, 29, 29, 0.8)",
      white: "#fff",
      black: "#212529",
      helper: "#8490ff",
      bg: "#f2f2f2",
      footer_bg: "rgb(39, 51, 51)",
      btn: "rgb(44, 55, 61)",
      border: "rgba(54, 54, 54, 0.5)",
      hr: "#ffffff",
      gradient:
        "linear-gradient(0deg, rgb(132 144 255) 0%, rgb(98 189 252) 100%)",
      shadow:
        "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;",
      shadowSupport: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
    },
    media: {
      mobile: "768px",
      tab: "998px",
    },
  };

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <GlobalStyle />
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Round selection */}
          <Route path="/roundselect" element={<RoundSelect />} />

          {/* Dynamic Round Intro */}
          <Route path="/round/:quizType" element={<RoundIntro />} />

          {/* Quizzes */}
          <Route
            path="/quiz/generalquiz"
            element={
              <QuizWrapper quizKey="generalquiz">
                <GeneralQuiz />
              </QuizWrapper>
            }
          />
          <Route
            path="/quiz/subjectquiz"
            element={
              <QuizWrapper quizKey="subjectquiz">
                <SubjectQuiz />
              </QuizWrapper>
            }
          />
          <Route
            path="/quiz/estimationquiz"
            element={
              <QuizWrapper quizKey="estimationquiz">
                <EstimationQuiz />
              </QuizWrapper>
            }
          />
          <Route
            path="/quiz/rapidfirequiz"
            element={
              <QuizWrapper quizKey="rapidfirequiz">
                <RapidFireQuiz />
              </QuizWrapper>
            }
          />
          <Route
            path="/quiz/buzzerquiz"
            element={
              <QuizWrapper quizKey="buzzerquiz">
                <BuzzerQuiz />
              </QuizWrapper>
            }
          />

          <Route path="/quiz/quickquiz" element={<QuickResponseQuiz />} />

          {/* Scoreboard */}
          <Route path="/result" element={<ResultsPage />} />

          {/* <Route path="/quizmaster" element={<QuizMaster />} /> */}

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminLogin />} />

          <Route path="/qm" element={<QuizMasterLogin />} />

          <Route path="/qm/quizselect" element={<QuizSelector />} />

          <Route path="/testing" element={<Testing />} />
          <Route path="/dummy" element={<DUMMY />} />

          {/* 404 Fallback */}
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
