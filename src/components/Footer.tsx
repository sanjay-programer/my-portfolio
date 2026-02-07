const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sanjay G. All rights reserved.
        </p>
        <p className="font-mono text-xs text-muted-foreground/50">
          Designed & Built with passion
        </p>
      </div>
    </footer>
  );
};

export default Footer;
