import { useState } from "react";

const variantes = {
    primary: {
        outer: "max-w-xs w-full bg-surface border border-line-2 text-surface-foreground rounded-lg",
        boton: "text-foreground opacity-50 hover:opacity-100 focus:outline-hidden dark:text-foreground",
        texto: "Bienvenido al sistema.",
        id: "hs-toast-soft-color-dark-label",
    },
    success: {
        outer: "max-w-xs w-full bg-teal-100 border border-teal-200 text-teal-800 rounded-lg dark:bg-teal-500/20 dark:border-teal-900 dark:text-teal-400",
        boton: "text-teal-800 opacity-50 hover:opacity-100 focus:outline-hidden bg-success-100 text-success-800",
        texto: "Cambio creado correctamente.",
        id: "hs-toast-soft-color-teal-label",
    },
    warning: {
        outer: "max-w-xs w-full bg-yellow-100 border border-yellow-200 text-yellow-800 rounded-lg dark:bg-yellow-500/20 dark:border-yellow-900 dark:text-yellow-400",
        boton: "text-yellow-800 opacity-50 hover:opacity-100 focus:outline-hidden dark:text-yellow-400",
        texto: "Contraseña con posibilidad a ser comprometida.",
        id: "hs-toast-soft-color-yellow-label",
    },
    error: {
        outer: "max-w-xs w-full bg-red-100 border border-red-200 text-red-800 rounded-lg dark:bg-red-500/20 dark:border-red-900 dark:text-red-400",
        boton: "text-red-800 opacity-50 hover:opacity-100 focus:outline-hidden",
        texto: "Error al crear el cambio.",
        id: "hs-toast-soft-color-red-label",
    },
};

const tamanios = {
    xs: "text-xs",
    s: "text-sm",
    m: "text-sm",
    l: "text-base",
    xl: "text-lg",
    xxl: "text-xl",
};

function Alerta({
    children,
    variant = "primary",
    size = "m",
    titulo,
    icon,
    onClose,
}) {
    const [visible, setVisible] = useState(true);
    const varianteFinal = variantes[icon] ? icon : variant;
    const alerta = variantes[varianteFinal] ?? variantes.primary;

    if (!visible) {
        return null;
    }

    function cerrarAlerta() {
        setVisible(false);
        onClose?.();
    }

    return (
        <div
            className={`${alerta.outer} ${tamanios[size] ?? tamanios.m}`}
            role="alert"
            tabIndex={-1}
            aria-labelledby={alerta.id}
        >
            <div id={alerta.id} className="flex p-4">
                {titulo ?? children ?? alerta.texto}
                <div className="ms-auto">
                    <button
                        type="button"
                        className={`shrink-0 flex justify-center items-center size-5 ${alerta.boton}`}
                        aria-label="Close"
                        onClick={cerrarAlerta}
                    >
                        <span className="sr-only">Close</span>
                        <svg
                            className="shrink-0 size-4"
                            xmlns="http://www.w3.org/2000/svg"
                            width={24}
                            height={24}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Alerta;
