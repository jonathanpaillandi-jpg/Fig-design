import GlobalHeader from "./GlobalHeader";
import GlobalFooter from "./GlobalFooter";

interface GlobalLayoutProps {
  children: React.ReactNode;
  headerVariant?: string;
}

/**
 * Layout Global - Assure la cohérence sur toutes les pages
 * Header fixe + contenu + Footer
 */
const GlobalLayout = ({ children, headerVariant }: GlobalLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <GlobalHeader variant={headerVariant} />
      <main className="flex-1 pt-16 md:pt-20">
        {children}
      </main>
      <GlobalFooter />
    </div>
  );
};

export default GlobalLayout;
