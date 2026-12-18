const variantes = {

    primary: "text-primary-500 border-primary-500 hover:bg-primary-500 focus:ring-brand-subtle rounded-full leading-5",
    secondary: "text-secondary-500 border-secondary-500 hover:bg-secondary-500 rounded-full leading-5",
    success: "text-success-500 border-success-500 hover:bg-success-500 rounded-full leading-5",
    warning: "text-warning-500 border-warning-500 hover:bg-warning-500 rounded-full leading-5",
    error: "text-error-500 border-error-500 hover:bg-error-500 rounded-full leading-5",
};

const tamanios = {
    xs: "text-xs px-2 py-1.5",
    s: "text-sm px-4 py-2.5",
    m: "text-base px-6 py-3",
    l: "text-lg px-8 py-4",
    xl: "text-xl px-10 py-5",
    xxl: "text-2xl px-12 py-6",
};




function Boton({ children = "Boton JSX", variant = "primary", size= "xl", onClick }) {
    return (

        <button type="button" onClick={onClick} className={`text-fg-brand bg-body-400 border border-brand hover:bg-brand hover:text-body focus:ring-4 
        focus:ring-brand-subtle font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none ${variantes[variant]} ${tamanios[size]}`}>
            {children}
        </button>
    );
}

export default Boton