import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function PublicLayout({ children } : LayoutProps< "/">) {
    
    return (
        <main>
            <Navbar />
            <div className="h-16" />
            {children}
            <Footer />
        </main>
    )
}