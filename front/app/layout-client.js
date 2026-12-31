'use client';

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./redux/store";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { initializeAuth } from "./redux/slices/authSlice";
import { fetchNews } from "./redux/slices/newsSlice";
import { initTheme } from "./redux/slices/themeSlice";
import LayoutComponent from "@/Components/LayoutComponent";
import { ThemeProvider } from "./Context/ThemeContext";
import { AlertContextProvider } from "./Context/AlertContext";
import { AuthContextProvider } from "./Context/AuthContext";
import { NewsContextProvider } from "./Context/NewsContext";

function RootLayoutContent({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initializeAuth());
    dispatch(initTheme());
    dispatch(fetchNews());
  }, [dispatch]);

  return <LayoutComponent>{children}</LayoutComponent>;
}

export default function RootLayoutClient({ children }) {
  return (
    <Provider store={store}>
      <PersistGate
        loading={<AppLoadingFallback />}
        persistor={persistor}
      >
        <ThemeProvider>
          <AlertContextProvider>
            <AuthContextProvider>
              <NewsContextProvider>
                <RootLayoutContent>{children}</RootLayoutContent>
              </NewsContextProvider>
            </AuthContextProvider>
          </AlertContextProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

function AppLoadingFallback() {
  return (
    <div
      className="min-h-screen w-full bg-background"
      role="status"
      aria-label="جارٍ تحميل الموقع"
      aria-busy="true"
    >
      <div className="h-9 w-full bg-zinc-950" />
      <div className="h-[73px] w-full border-b border-border bg-card" />
      <main className="container mx-auto space-y-5 px-4 py-10">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />
        <div className="h-56 animate-pulse rounded-3xl bg-muted sm:h-72" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-28 animate-pulse rounded-2xl bg-muted" />
          <div className="h-28 animate-pulse rounded-2xl bg-muted" />
          <div className="h-28 animate-pulse rounded-2xl bg-muted" />
        </div>
      </main>
      <span className="sr-only">جارٍ تهيئة بيانات الموقع.</span>
    </div>
  );
}
