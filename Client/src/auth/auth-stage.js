import { createContext, useContext, useEffect } from "react";

// Stage state channel between auth pages and the shared shell:
// pages publish headline/progress, the shell renders them in place.
export const AuthStageContext = createContext(null);

export function useAuthStage(stage) {
  const setStage = useContext(AuthStageContext);
  const { headlineBefore, headlineAccent, stageSubline, farLabel, success } = stage;
  const { done, total, ratio } = stage.progress;
  useEffect(() => {
    setStage?.({
      headlineBefore,
      headlineAccent,
      stageSubline,
      farLabel,
      success,
      progress: { done, total, ratio },
    });
  }, [setStage, headlineBefore, headlineAccent, stageSubline, farLabel, success, done, total, ratio]);
}
