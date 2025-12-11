import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import './Layout.css';


export default function Layout(props) {
  const [isReadyForInstall, setIsReadyForInstall] = React.useState(false);

  useEffect(() => {
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      console.log("👍", "beforeinstallprompt", event);
      window.deferredPrompt = event;
      setIsReadyForInstall(true);
    });
  }, []);
  

  async function downloadApp() {
    console.log("👍", "butInstall-clicked");
    const promptEvent = window.deferredPrompt;
    if (!promptEvent) {
      console.log("oops, no prompt event guardado en window");
      return;
    }
    promptEvent.prompt();
    const result = await promptEvent.userChoice;
    console.log("👍", "userChoice", result);
    window.deferredPrompt = null;
    setIsReadyForInstall(false);
  }

  return (
<div className="App min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center">
  <header className="w-full bg-blue-600 text-white py-6 shadow-md text-center">
    <h1 className="text-3xl font-bold tracking-wide mb-3">PWA</h1>
    {isReadyForInstall && (
      <button
        onClick={downloadApp}
        className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
      >
        Descárgame Aquí
      </button>
    )}
  </header>

  <nav className="w-full bg-white shadow-sm mt-4">
    <ul className="flex justify-center gap-8 py-3">
      <li>
        <Link
          to="/"
          className="text-blue-600 font-medium hover:text-blue-800 transition duration-150"
        >
          Inicio
        </Link>
      </li>
      <li>
        <Link
          to="/acerca"
          className="text-blue-600 font-medium hover:text-blue-800 transition duration-150"
        >
          Acerca
        </Link>
      </li>
      <li>
        <Link
          to="/galeria"
          className="text-blue-600 font-medium hover:text-blue-800 transition duration-150"
        >
          Galería
        </Link>
      </li>
    </ul>
  </nav>

  <main className="flex-1 w-full max-w-5xl p-6">{props.children}</main>

  <footer className="w-full bg-blue-600 text-white py-4 text-center text-sm">
  </footer>
</div>

  );
}
