export const styles = {
    header: "w-full bg-background shadow-lg shadow-black/20 relative z-40",
    container: "max-w-285 my-0 mx-auto px-4 h-16 flex items-center justify-between",
    logo: "text-xl font-bold text-white tracking-tight uppercase",
    nav: "flex items-center gap-8 text-sm",
    actions: "flex items-center gap-4 text-sm font-medium",
    logoutBtn: "cursor-pointer bg-brand-orange text-white hover:bg-brand-orange-hover px-4 py-2 rounded-lg transition-colors",
    loginBtn: "text-gray hover:text-gray-hover transition-colors px-3 py-2",
    registerBtn: "bg-brand-orange text-white hover:bg-brand-orange-hover px-4 py-2 rounded-lg transition-colors"
};

export const linkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive ? 'text-gray-hover font-medium transition-colors' : 'text-gray hover:text-gray-hover transition-colors';
}