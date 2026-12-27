// Image with an icon placeholder when there is none.
export default function Picture({ src, alt, icon: Icon, className = "" }) {
  if (src) return <img src={src} alt={alt} className={`object-cover ${className}`} />;
  return (
    <div className={`flex items-center justify-center bg-brand-soft text-brand ${className}`}>
      <Icon className="h-1/3 max-h-12 w-1/3 max-w-12" />
    </div>
  );
}
