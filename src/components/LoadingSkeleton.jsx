export default function LoadingSkeleton() {
return (
<div className="skeleton-container">
<div className="skeleton skeleton-heading"></div>
<div className="stats-grid">
{[1, 2, 3, 4].map((item) => (
<div className="skeleton skeleton-card" key={item}></div>
))}
</div>
<div className="skeleton skeleton-content"></div>
<div className="skeleton skeleton-content"></div>
</div>
);
}
